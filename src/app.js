let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon'];
let domain = ['com', 'org', 'es'];

function domainGenerator(pronouns, adjs, nouns, domains) {
  let result = [];

  for (let p of pronouns) {
    for (let a of adjs) {
      for (let n of nouns) {
        for (let d of domains) {
          result.push(`${p}${a}${n}.${d}`);
        }
      }
    }
  }
  return result;
}

//Generar los dominios
const domains = domainGenerator(pronoun, adj, noun, domain);

// Seleccionar el UL
const list = document.getElementById("domain-list");

// Imprimir
for (let d of domains) {
  const li = document.createElement("li");
  li.textContent = d;
  list.appendChild(li);
}