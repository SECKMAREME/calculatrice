      let ecran = document.querySelector(".ecran");
      let boutons = document.querySelectorAll("button");
      alert("j'ai fini");
      let resultat = "";

      // Quand on clique sur un bouton chiffre ou opérateur
      boutons.forEach((boutons) => {
        boutons.addEventListener("click", () => {
          let value = boutons.textContent;

          if (value === "x") { //pour chqnger le crois en multiplication //
            value = "*";
          } 

          if (value === "AC") { //traduit si la on touche sur AC on aura rien comme resultat et l'ecran n'affiche rien//
            resultat = "";
            ecran.value = "";
          } else if (value === "=") { //traduit si apres calcul on clique sur le egal il va donner le resultat sur l'ecran et le eval permet de faire le calcule//
            try {
              resultat = eval(resultat).toString();
              ecran.value = resultat;
            } catch (error) {
              ecran.value = "Erreur";//si le syntqxe est fqux il s'affiche erreur//
              resultat = "";
            }
          } else {
            resultat += value;
            ecran.value = resultat;
          }
        });
      });
