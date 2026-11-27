import { db } from "../lib/db";

type NyFilm = {
  titel: string;
  ar: number;
  regissor: string;
  handling: string;
};

const filmer: NyFilm[] = [
  { titel: "Pulp Fiction", ar: 1994, regissor: "Quentin Tarantino", handling: "Flera kriminella öden flätas samman i Los Angeles: två torpeder, en gangsterfru, en boxare och ett mystiskt portfölj." },
  { titel: "The Shawshank Redemption", ar: 1994, regissor: "Frank Darabont", handling: "En oskyldigt dömd bankman bygger vänskap och hopp under flera decennier i ett hårt amerikanskt fängelse." },
  { titel: "The Godfather", ar: 1972, regissor: "Francis Ford Coppola", handling: "Máfiafamiljen Corleones åldrande överhuvud överlåter makten till sin motvillige yngste son." },
  { titel: "Schindler's List", ar: 1993, regissor: "Steven Spielberg", handling: "Affärsmannen Oskar Schindler räddar över tusen judar från förintelsen genom att anställa dem i sin fabrik." },
  { titel: "Forrest Gump", ar: 1994, regissor: "Robert Zemeckis", handling: "En enkel man från Alabama råkar vara med om flera av 1900-talets största händelser i USA." },
  { titel: "The Matrix", ar: 1999, regissor: "Lana och Lilly Wachowski", handling: "En hacker upptäcker att verkligheten är en datorsimulering och ansluter sig till motståndsrörelsen." },
  { titel: "Fight Club", ar: 1999, regissor: "David Fincher", handling: "En sömnlös kontorsanställd startar en underjordisk slagsmålsklubb tillsammans med den karismatiske Tyler Durden." },
  { titel: "Inception", ar: 2010, regissor: "Christopher Nolan", handling: "En drömtjuv får i uppdrag att plantera en idé i någons undermedvetna via flera drömlager." },
  { titel: "Parasite", ar: 2019, regissor: "Bong Joon-ho", handling: "En fattig familj tar sig in i en rik familjs hem, med oväntade och våldsamma följder." },
  { titel: "Spirited Away", ar: 2001, regissor: "Hayao Miyazaki", handling: "En tioårig flicka fastnar i andarnas värld och måste arbeta på ett badhus för att rädda sina föräldrar." },
  { titel: "Gladiator", ar: 2000, regissor: "Ridley Scott", handling: "En förrådd romersk general blir gladiator och söker hämnd på kejsaren som mördade hans familj." },
  { titel: "Jurassic Park", ar: 1993, regissor: "Steven Spielberg", handling: "En nöjespark med klonade dinosaurier spårar ur när säkerhetssystemen slås ut." },
  { titel: "Titanic", ar: 1997, regissor: "James Cameron", handling: "En kärlekshistoria mellan en fattig konstnär och en rik kvinna ombord på det olycksdrabbade skeppet." },
  { titel: "Det sjunde inseglet", ar: 1957, regissor: "Ingmar Bergman", handling: "En riddare spelar schack med Döden under digerdöden i medeltidens Sverige." },
  { titel: "Fanny och Alexander", ar: 1982, regissor: "Ingmar Bergman", handling: "Två syskon i Uppsala upplever familjens glädje och sorg efter faderns död och moderns omgifte." },
  { titel: "Låt den rätte komma in", ar: 2008, regissor: "Tomas Alfredson", handling: "En mobbad pojke i Blackeberg blir vän med en mystisk flicka som visar sig vara vampyr." },
  { titel: "Jönssonligan får guldfeber", ar: 1984, regissor: "Mille Schmidt", handling: "Sickan Jönsson och gänget försöker genomföra ännu ett storslaget kuppförsök." },
  { titel: "Blade Runner", ar: 1982, regissor: "Ridley Scott", handling: "En jägare av replikanter i ett dystert Los Angeles ställs inför frågan om vad som gör någon mänsklig." },
  { titel: "Interstellar", ar: 2014, regissor: "Christopher Nolan", handling: "Astronauter reser genom ett maskhål för att hitta en ny hemvist åt en döende mänsklighet." },
  { titel: "Amélie från Montmartre", ar: 2001, regissor: "Jean-Pierre Jeunet", handling: "En blyg servitris i Paris börjar i hemlighet förbättra andras liv samtidigt som hon söker kärlek själv." },
];

db.exec(`
  DROP TABLE IF EXISTS filmer;

  CREATE TABLE filmer (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    titel     TEXT NOT NULL,
    ar        INTEGER NOT NULL,
    regissor  TEXT NOT NULL,
    handling  TEXT NOT NULL
  );
`);

const insert = db.prepare(
  "INSERT INTO filmer (titel, ar, regissor, handling) VALUES (@titel, @ar, @regissor, @handling)"
);

const insertMany = db.transaction((rader: NyFilm[]) => {
  for (const rad of rader) insert.run(rad);
});

insertMany(filmer);

const { antal } = db
  .prepare("SELECT COUNT(*) AS antal FROM filmer")
  .get() as { antal: number };

console.log(`Klart! ${antal} filmer inlagda i filmdb.sqlite`);