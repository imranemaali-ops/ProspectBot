from flask import Flask, render_template, request, redirect, url_for, session, jsonify
from openai import OpenAI
import os
import json
import requests

app = Flask(__name__)
app.secret_key = "prospectbot_secret_key_2025"

DATA_FILE = "users.json"


# ========== FONCTIONS UTILITAIRES ==========
def load_users():
    """Charge les utilisateurs depuis le fichier JSON"""
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}


def save_users(users):
    """Sauvegarde les utilisateurs dans le fichier JSON"""
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(users, f, indent=2, ensure_ascii=False)


# ========== ROUTES PRINCIPALES ==========
@app.route('/')
def home():
    """Page d'accueil"""
    return render_template('index.html')


@app.route('/signup', methods=['GET', 'POST'])
def signup():
    """Page d'inscription"""
    if request.method == 'POST':
        name = request.form.get('name', '').strip()
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '').strip()
        openai_key = request.form.get('openai_key', '').strip()
        google_key = request.form.get('google_key', '').strip()

        # Validation
        if not all([name, email, password, openai_key, google_key]):
            return render_template('signup.html', error="Tous les champs sont requis.")

        users = load_users()
        
        # Vérification si l'email existe déjà
        if isinstance(users, dict) and email in users:
            return render_template('signup.html', error="Ce compte existe déjà.")

        # Si users n'est pas un dict, on le réinitialise
        if not isinstance(users, dict):
            users = {}

        # Création du compte
        users[email] = {
            "name": name,
            "password": password,
            "openai_key": openai_key,
            "google_key": google_key
        }
        save_users(users)
        
        return redirect(url_for('login'))
    
    return render_template('signup.html')


@app.route('/login', methods=['GET', 'POST'])
def login():
    """Page de connexion"""
    if request.method == 'POST':
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '').strip()
        users = load_users()

        if email in users and users[email]['password'] == password:
            session['user_email'] = email
            return redirect(url_for('dashboard'))
        
        return render_template('login.html', error="Email ou mot de passe incorrect.")
    
    return render_template('login.html')


@app.route('/logout')
def logout():
    """Déconnexion"""
    session.pop('user_email', None)
    return redirect(url_for('home'))


@app.route('/dashboard')
def dashboard():
    """Tableau de bord"""
    if "user_email" not in session:
        return redirect(url_for('login'))

    user = load_users().get(session['user_email'])
    return render_template('dashboard.html', user=user)


# ========== RECHERCHE GOOGLE PLACES ==========
@app.route('/search', methods=['POST'])
def search():
    """Recherche d'entreprises via Google Places API"""
    try:
        if "user_email" not in session:
            return jsonify({"error": "Non authentifié"}), 401

        data = request.get_json(force=True)
        secteur = data.get('secteur', '').strip()
        ville = data.get('ville', '').strip()
        page_token = data.get('page_token', None)  # Pour la pagination

        if not secteur or not ville:
            return jsonify({"error": "Secteur et ville requis"}), 400

        user = load_users().get(session['user_email'])
        google_key = user.get('google_key')

        if not google_key:
            return jsonify({"error": "Clé Google API manquante"}), 400

        # Requête Google Places
        url = f"https://maps.googleapis.com/maps/api/place/textsearch/json"
        params = {
            "key": google_key,
            "language": "fr"
        }

        # Si c'est une nouvelle recherche
        if not page_token:
            query = f"{secteur} à {ville}"
            params["query"] = query
        else:
            # Si on veut la page suivante
            params["pagetoken"] = page_token

        response = requests.get(url, params=params, timeout=10)
        response.raise_for_status()
        api_data = response.json()

        # Extraction des résultats
        results = []
        for place in api_data.get("results", [])[:5]:
            # Récupérer les détails pour avoir le site web
            place_id = place.get("place_id")
            details_url = f"https://maps.googleapis.com/maps/api/place/details/json"
            details_params = {
                "place_id": place_id,
                "fields": "name,formatted_address,website",
                "key": google_key
            }
            
            try:
                details_response = requests.get(details_url, params=details_params, timeout=5)
                details_data = details_response.json()
                place_details = details_data.get("result", {})
                
                results.append({
                    "name": place_details.get("name", place.get("name", "Nom inconnu")),
                    "address": place_details.get("formatted_address", place.get("formatted_address", "Adresse inconnue")),
                    "website": place_details.get("website", "Non disponible")
                })
            except:
                results.append({
                    "name": place.get("name", "Nom inconnu"),
                    "address": place.get("formatted_address", "Adresse inconnue"),
                    "website": place.get("website", "Non disponible")
                })

        # Récupérer le token pour la page suivante
        next_page_token = api_data.get("next_page_token", None)

        print(f"✅ Recherche: {len(results)} entreprises trouvées")
        return jsonify({
            "results": results,
            "next_page_token": next_page_token
        })

    except requests.RequestException as e:
        print(f"❌ Erreur API Google: {e}")
        return jsonify({"error": f"Erreur API Google: {str(e)}"}), 500
    except Exception as e:
        print(f"❌ Erreur recherche: {e}")
        return jsonify({"error": str(e)}), 500


# ========== ANALYSE IA AVEC OPENAI ==========
@app.route('/analyze', methods=['POST'])
def analyze():
    """Analyse IA des entreprises"""
    try:
        if "user_email" not in session:
            return jsonify({"error": "Non authentifié"}), 401

        data = request.get_json(force=True)
        entreprises = data.get("entreprises", [])

        if not entreprises:
            return jsonify({"error": "Aucune entreprise à analyser"}), 400

        user = load_users().get(session["user_email"])
        openai_key = user.get("openai_key")

        if not openai_key:
            return jsonify({"error": "Clé OpenAI manquante"}), 400

        client = OpenAI(api_key=openai_key)
        results = []

        # Limite à 5 entreprises pour éviter les coûts
        for entreprise in entreprises[:5]:
            name = entreprise.get('name', 'Inconnu')
            address = entreprise.get('address', 'Inconnue')
            website = entreprise.get('website', 'Non disponible')

            # Prompt pour l'IA
            prompt = f"""
Tu es un expert en marketing digital et prospection pour agences web.

Analyse cette entreprise :
- Nom : {name}
- Adresse : {address}
- Site web : {website}

Fournis une analyse complète en format simple et lisible :

Note SEO : X/10 (évalue la présence en ligne)
Note Design : X/10 (évalue la qualité visuelle du site si disponible)

Points d'amélioration :
- Liste 2-3 suggestions concrètes

Message de prospection :
Rédige un message personnalisé de 3-4 lignes pour proposer des services de web design/développement

Important : N'utilise PAS de ** pour le formatage, écris en texte simple.
"""

            try:
                # Appel OpenAI
                response = client.chat.completions.create(
                    model="gpt-4o-mini",
                    messages=[
                        {
                            "role": "system",
                            "content": "Tu es un expert en analyse web, SEO et prospection commerciale pour agences digitales."
                        },
                        {
                            "role": "user",
                            "content": prompt
                        }
                    ],
                    temperature=0.7,
                    max_tokens=500
                )

                analysis_text = response.choices[0].message.content.strip()
                
                # Extraction des notes (simplifiée)
                seo_score = "N/A"
                design_score = "N/A"
                
                if "SEO" in analysis_text and "/10" in analysis_text:
                    try:
                        seo_part = analysis_text.split("SEO")[1].split("/10")[0]
                        seo_score = seo_part.strip().split()[-1] + "/10"
                    except:
                        pass
                
                if "Design" in analysis_text and "/10" in analysis_text:
                    try:
                        design_part = analysis_text.split("Design")[1].split("/10")[0]
                        design_score = design_part.strip().split()[-1] + "/10"
                    except:
                        pass

            except Exception as ai_error:
                print(f"❌ Erreur OpenAI pour {name}: {ai_error}")
                analysis_text = f"Erreur d'analyse : {str(ai_error)}"
                seo_score = "N/A"
                design_score = "N/A"

            results.append({
                "name": name,
                "address": address,
                "website": website,
                "seo_score": seo_score,
                "design_score": design_score,
                "analysis": analysis_text
            })

        print(f"✅ Analyse: {len(results)} entreprises analysées")
        return jsonify({"results": results})

    except Exception as e:
        print(f"❌ Erreur analyse: {e}")
        return jsonify({"error": str(e)}), 500


# ========== LANCEMENT ==========
if __name__ == "__main__":
    print("🚀 ProspectBot démarré sur http://127.0.0.1:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)