# Apple Wallet — prérequis (non implémenté, aucune simulation)
Le bouton « Ajouter à Apple Wallet » **n'existe pas** dans V4 : aucun faux bouton. Prérequis pour l'intégrer :
1. Compte Apple Developer Program (dépense : abonnement annuel — **validation de GRAW requise**) ; Pass Type ID + certificat de signature (secret : stocké côté serveur uniquement, jamais dans le dépôt).
2. Un point d'émission serveur qui génère le `.pkpass` signé pour **un voyageur vérifié** (preuve `get_my_traveler_status() = verified`) avec un jeton signé, à durée limitée.
3. Définition du contenu : nom, statut, édition ; **aucun vol ni siège tant que SKYLINE n'a pas confirmé**. Pas de QR tant que le contrôle d'accès n'est pas défini.
4. Tests sur appareil réel (Wallet ne s'émule pas).
