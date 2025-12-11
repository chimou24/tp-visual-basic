//Création classe simple
class Etudiant{
    constructor(nom,age){
        this.nom = nom;
        this.age = age;
    }
}

let et1 = new Etudiant("Rami",23);
let et2 = new Etudiant("Mohamed",21);

//Méthode info()
class Etudiant{
    constructor(nom,age){
        this.nom = nom;
        this.age = age;
    }

    info(){
        return `Etudiant nom:${this.nom} a pour age:${this.age}`;
    }
}

//Héritage
class Stagiaire extends Etudiant{
    constructor(nom,age,stage){
        super(nom,age);
        this.stage = stage;
    }

    info(){
        return `Stagiaire nom:${this.nom} a pour age:${this.age} stage:${this.stage}`;
    }
}

//Modules ES6 :Etudiant.js
const Etablissement='GENIO'

class Etudiant{
    constructor(nom,age){
        this.nom=nom;
        this.age=age;
    }
}

function info(etudiant){
    return `nom:${etudiant.nom} age:${etudiant.age}`;
}

export default Etudiant;
export {Etablissement,info};

//Index.js
import Etudiant,{Etablissement,info} from './Etudiant.js'

let etd1 = new Etudiant("Rami",33);
console.log(info(etd1));

//Template literals
const salutation = "salut";
const nom = "Rami";

console.log(`${salutation}  ${nom}`);

//Ternary Operator
let isMember = true;
let remise = isMember == true ? 0.2 : 0.1;
console.log("remise:", remise);

//Gestion valeur nulle :
//cas 1
let nom;
let salutation = nom ? "salut " + nom : "inconnu";
console.log(salutation);

//cas 2
let nom="Rami";
let salutation=nom?"salut "+nom:"inconnu";
console.log(salutation);

//Destructuring objet
const personne = {
    nom:"Mohamed",
    age:33,
    adresse:{rue:14,ville:"Tunis"}
};

const {nom,age,adresse:{rue},adresse:{ville}} = personne;
console.log(nom,age,rue,ville);

//Destructuring dans une fonction
function presentation({nom,age,adresse:{rue},adresse:{ville}}){
    console.log("salut",nom,age,rue,ville);
}

//Array.map
const personnes = [
    { nom: "Rami", age: 33, estMember: true },
    { nom: "Mohamed", age: 24, estMember: false },
    { nom: "Arij", age: 45, estMember: true },
    { nom: "Meriam", age: 37, estMember: false },
];

const noms = personnes.map(function(pers){
    return pers.nom;
});

console.log(noms);

//Exercice nums multipliés par 3
let nums = [2,5,8,7,3];
let nouvNums = nums.map(x => x*3);

//Array.filter
const persAgés = personnes.filter(function(pers){
    return pers.age >= 35;
});
console.log(persAgés);

//Exercice : noms des membres
let nomAges = personnes
    .filter(p => p.estMember == true)
    .map(p => p.nom);

//Array.find
const pers1 = personnes.find(function(pers){
    return pers.age >= 45;
});
console.log(pers1);

//Array.reduce
const clients = [
    { nom: "Rami", montant: 4500 },
    { nom: "Mohamed", montant: 2300 },
    { nom: "Arij", montant: 5500 },
    { nom: "Meriam", montant: 7700 },
];

const totalMontants = clients.reduce(function(total,client){
    return total += client.montant;
},0);

console.log(totalMontants);

//Destructuring Array
let numbers=[10,20,30,40,50];
const [a,b,...rest] = numbers;
console.log(a,b,rest);

//Copier un Array
const numbers2=[...numbers];
console.log(numbers2);

//Swap variables
let x=10;
let y=20;
[x,y] = [y,x];
console.log(x,y);

//Récursivité
function fact(n){
    if(n===0){
        return 1;
    }else{
        return n * fact(n-1);
    }
}

console.log(fact(4));

//Fermeture (Closure)
function compteur(){
    let count = 0;
    return function(){
        count++;
        return count;
    }
}

let next = compteur();
console.log(next());
console.log(next());
console.log(next());

//Arrow Functions
const mySomme = (a,b) => a+b;
console.log(mySomme(3,4));

const fact3 = n => (n===0 ? 1 : n * fact3(n-1));

//Spread operator
function produit(a,b,c){
    return a*b*c;
}

let numbers=[2,3,4];
console.log(produit(...numbers));

//Pure functions
//ex1
let mutateValue = 10;
function impureFonction(newValue){
    return mutateValue += newValue;
}
//ex2
immutableValue = 10;
function pureFonction(newValue){
    return immutableValue + newValue;
}

//Ajouter élément (pure)
myList=[1,2,3,4,5];

function pureAppend(value){
    appendMyList=[...myList,value];
    return appendMyList;
}

//Insérer élément (pure)
function pureInject(index,newValue){
    return [
        ...dontMutateInjection.slice(0, index),
        newValue,
        ...dontMutateInjection.slice(index)
    ];
}

//Supprimer élément
function pureDeleteFonction(id){
    return [...inscriptions.filter((ins)=>ins.id != id)];
}

//Modifier note (pureUpdateNote)
function pureUpdateNote(id,module,note){
    const updatednotes = [
        ...notes.filter(n => !(n.id===id && n.module===module)),
        {id:id,module:module,note:note}
    ];
    return updatednotes;
}

//Ajouter attribut dans objet
personne={id:10,nom:'Rami'}

function addAge(age){
    let pers={...personne,age:age}
    return pers;
}



         