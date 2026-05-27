export const getFirebaseErrorMessage = (
  code: string
) => {
  switch (code) {
    case "auth/user-not-found":
      return "Aucun compte trouvé avec cet email.";

    case "auth/wrong-password":
      return "Mot de passe incorrect.";

    case "auth/email-already-in-use":
      return "Cet email est déjà utilisé.";

    case "auth/invalid-email":
      return "Adresse email invalide.";

    case "auth/weak-password":
      return "Le mot de passe doit contenir au moins 6 caractères.";

    case "auth/network-request-failed":
      return "Problème de connexion Internet.";

    case "auth/too-many-requests":
      return "Trop de tentatives. Réessayez plus tard.";

    case "auth/popup-closed-by-user":
      return "Connexion Google annulée.";

    default:
      return "Une erreur est survenue.";
  }
};