require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const filmes = [
    {
        nome: "Um Sonho de Liberdade",
        sinopse: "Dois homens presos se reúnem ao longo de vários anos, encontrando consolo e eventual redenção através de atos de decência comum.",
        duracao: 142,
        data_lancamento: new Date("1994-10-14"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNllWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_.jpg",
        valor_unitario: 29.90
    },
    {
        nome: "O Poderoso Chefão",
        sinopse: "O patriarca idoso de uma dinastia do crime organizado transfere o controle de seu império clandestino para seu filho relutante.",
        duracao: 175,
        data_lancamento: new Date("1972-03-24"),
        data_relancamento: new Date("2022-02-25"),
        foto_capa: "https://m.media-amazon.com/images/M/MV5BMkw1ZmMwMGItYzAyNi00M2IwLWExZjQtNmI1OWZiMmVhNmFmXkEyXkFqcGdeQXVyMTAyOTE2ODg0._V1_.jpg",
        valor_unitario: 25.90
    },
    {
        nome: "Batman: O Cavaleiro das Trevas",
        sinopse: "Quando a ameaça conhecida como O Coringa surge de seu passado misterioso, ele causa estragos e caos nas pessoas de Gotham.",
        duracao: 152,
        data_lancamento: new Date("2008-07-18"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg",
        valor_unitario: 19.90
    },
    {
        nome: "O Poderoso Chefão II",
        sinopse: "Em 1950, Michael Corleone, agora à frente da família, tenta expandir o negócio do crime a Las Vegas, Los Angeles e Cuba.",
        duracao: 202,
        data_lancamento: new Date("1974-12-20"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BMWMwMGQzZTItY2JlNC00OWZiLWIyMDctNDk2ZDQ2YjRjMWQ0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
        valor_unitario: 25.90
    },
    {
        nome: "12 Homens e uma Sentença",
        sinopse: "Um jurado obstinado tenta convencer os outros 11 jurados de que o caso não é tão claro quanto parece.",
        duracao: 96,
        data_lancamento: new Date("1957-04-10"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BMWU4N2FjNzYtNTVkNC00NzQ0LTg0MjAtYTJlMjFhNGUxZDFmXkEyXkFqcGdeQXVyNjc1NTYyMjg@._V1_.jpg",
        valor_unitario: 15.90
    },
    {
        nome: "A Lista de Schindler",
        sinopse: "Na Polônia ocupada pelos alemães durante a Segunda Guerra Mundial, o industrial Oskar Schindler começa a ser preocupar com seus trabalhadores judeus.",
        duracao: 195,
        data_lancamento: new Date("1993-12-15"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BNDE4OTMxMTctNmRhYy00NWE2LTg3NzItY2ZjZDBjYWFkODU3XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg",
        valor_unitario: 22.90
    },
    {
        nome: "O Senhor dos Anéis: O Retorno do Rei",
        sinopse: "Gandalf e Aragorn lideram o Mundo dos Homens contra o exército de Sauron para desviar o olhar de Frodo e Sam quando eles se aproximam á Montanha da Perdição.",
        duracao: 201,
        data_lancamento: new Date("2003-12-17"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BNzA5ZDNlZWMtM2NhNS00NDJjLTk4NDItYTRmY2EwMWZlMTY3XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
        valor_unitario: 29.90
    },
    {
        nome: "Pulp Fiction: Tempo de Violência",
        sinopse: "As vidas de dois assassinos da máfia, um boxeador, a esposa de um gângster e dois bandidos de lanchonete se entrelaçam em quatro histórias de violência e redenção.",
        duracao: 154,
        data_lancamento: new Date("1994-10-14"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
        valor_unitario: 19.90
    },
    {
        nome: "O Senhor dos Anéis: A Sociedade do Anel",
        sinopse: "Um manso hobbit do Condado e oito companheiros partem em uma jornada para destruir o poderoso Um Anel e salvar a Terra-média das Trevas.",
        duracao: 178,
        data_lancamento: new Date("2001-12-19"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY2ZmZhOTgxN2YzXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
        valor_unitario: 29.90
    },
    {
        nome: "Três Homens em Conflito",
        sinopse: "Um impostor se junta a dois homens para encontrar fortuna num remoto cemitério.",
        duracao: 161,
        data_lancamento: new Date("1966-12-23"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BNjJlYmNkZGItM2UyYS00NTUxLWJiYmItNmFkZDhmOTViYjI1XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_.jpg",
        valor_unitario: 18.90
    },
    {
        nome: "Forrest Gump: O Contador de Histórias",
        sinopse: "As presidências de Kennedy e Johnson, a guerra do Vietnã, o escândalo de Watergate e outros eventos históricos desenrolam-se através da perspectiva de um homem do Alabama.",
        duracao: 142,
        data_lancamento: new Date("1994-07-06"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg",
        valor_unitario: 21.90
    },
    {
        nome: "O Senhor dos Anéis: As Duas Torres",
        sinopse: "Enquanto Frodo e Sam se aproximam de Mordor com a ajuda do astuto Gollum, a comunidade dividida resiste, lutando contra o novo aliado de Sauron, Saruman.",
        duracao: 179,
        data_lancamento: new Date("2002-12-18"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BZGMxZTdjZmYtMmE2Ni00ZWJkLWE2ODczMWMxZDUxZGY2OTFkXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
        valor_unitario: 29.90
    },
    {
        nome: "A Origem",
        sinopse: "Um ladrão que rouba segredos corporativos através do uso de tecnologia de compartilhamento de sonhos é dada a tarefa inversa de plantar uma ideia na mente de um C.E.O.",
        duracao: 148,
        data_lancamento: new Date("2010-07-16"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
        valor_unitario: 24.90
    },
    {
        nome: "Clube da Luta",
        sinopse: "Um trabalhador de escritório com insônia e um fabricante de sabonetes despreocupado formam um clube de luta clandestino que evolui para algo muito maior.",
        duracao: 139,
        data_lancamento: new Date("1999-10-15"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BMmEzNTkxNzYtNzE0Yy00ZjhzLTllYjktZTRiZWQwNzY3ZTgwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
        valor_unitario: 19.90
    },
    {
        nome: "Matrix",
        sinopse: "Um hacker aprende com rebeldes misteriosos sobre a verdadeira natureza de sua realidade e seu papel na guerra contra seus controladores.",
        duracao: 136,
        data_lancamento: new Date("1999-03-31"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg",
        valor_unitario: 20.90
    },
    {
        nome: "Os Bons Companheiros",
        sinopse: "A história de Henry Hill e sua vida na máfia, abrangendo seu relacionamento com sua esposa Karen Hill e seus parceiros de crime Jimmy Conway e Tommy DeVito.",
        duracao: 146,
        data_lancamento: new Date("1990-09-19"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BY2NkZjEzMDgtN2RjYy00YzM1LWI4ZmQtMjIwYjFjNmI3ZGEwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
        valor_unitario: 23.90
    },
    {
        nome: "Guerra nas Estrelas: O Império Contra-Ataca",
        sinopse: "Após a destruição da Estrela da Morte, as forças imperiais perseguem os rebeldes, acabando em um confronto direto.",
        duracao: 124,
        data_lancamento: new Date("1980-05-21"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BYmU1NDRjNDgtMzhiMi00NjZmLTg5NGItZDNiZjU5NTU4OTE0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
        valor_unitario: 25.90
    },
    {
        nome: "Um Estranho no Ninho",
        sinopse: "Um criminoso alega insanidade para ser internado em uma instituição mental, onde ele se rebela contra a enfermeira opressiva e reúne os pacientes assustados.",
        duracao: 133,
        data_lancamento: new Date("1975-11-19"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BZjA0OWVhOTAtYWQxNi00YzNhLWI4ZGItYzhkZWU1MTc2ZGVmXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg",
        valor_unitario: 18.90
    },
    {
        nome: "Interestelar",
        sinopse: "Uma equipe de exploradores viaja através de um buraco de minhoca no espaço, na tentativa de garantir a sobrevivência da humanidade.",
        duracao: 169,
        data_lancamento: new Date("2014-11-07"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg",
        valor_unitario: 26.90
    },
    {
        nome: "Cidade de Deus",
        sinopse: "Nos caminhos do crime do Rio de Janeiro, dois jovens seguem caminhos diferentes: um se torna fotógrafo e o outro um traficante.",
        duracao: 130,
        data_lancamento: new Date("2002-08-30"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BOTMwYjc5ZmItYTFjZC00ZGQ3LTlkNTMtMjZiNTZlMWQ0NzQwXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_.jpg",
        valor_unitario: 28.90
    },
    {
        nome: "Se7en: Os Sete Crimes Capitais",
        sinopse: "Dois detetives, um novato e um veterano, caçam um serial killer que usa os sete pecados capitais como seus motivos.",
        duracao: 127,
        data_lancamento: new Date("1995-09-22"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BOTUwODM5MTctZjczMi00OTk4LTg3NWUtNmVhMTAzNTNjYjcyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg",
        valor_unitario: 19.90
    },
    {
        nome: "O Silêncio dos Inocentes",
        sinopse: "Uma jovem cadete do F.B.I. deve receber a ajuda de um assassino canibal encarcerado e manipulador para ajudar a pegar outro serial killer.",
        duracao: 118,
        data_lancamento: new Date("1991-02-14"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BNjNhZTk0ZmEtNjJhMi00YzFlLWE1MmEtYzM1M2ZmMGMwMTU4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg",
        valor_unitario: 21.50
    },
    {
        nome: "O Resgate do Soldado Ryan",
        sinopse: "Seguindo os desembarques na Normandia, um grupo de soldados dos EUA vai atrás das linhas inimigas para recuperar um paraquedista cujos irmãos foram mortos em ação.",
        duracao: 169,
        data_lancamento: new Date("1998-07-24"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BZjhkMDM4MWItZTVjOC00ZDRhLThmYTAtM2I5NzBmNmNlMzI1XkEyXkFqcGdeQXVyNDYyMDk5MTU@._V1_.jpg",
        valor_unitario: 23.50
    },
    {
        nome: "A Viagem de Chihiro",
        sinopse: "Durante a mudança de sua família para o subúrbio, uma menina sombria de 10 anos vagueia por um mundo governado por deuses, bruxas e espíritos.",
        duracao: 125,
        data_lancamento: new Date("2003-07-18"), // Data Br
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZTY5YWQ0NTgxNGEwXkEyXkFqcGdeQXVyODM0NDE3NDE@._V1_.jpg",
        valor_unitario: 17.90
    },
    {
        nome: "À Espera de um Milagre",
        sinopse: "As vidas dos guardas no corredor da morte são afetadas por um de seus encargos: um homem negro acusado de assassinato infantil e estupro, mas que tem um dom misterioso.",
        duracao: 189,
        data_lancamento: new Date("1999-12-10"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BMTUxMzQyNjA5MF5BMl5BanBnXkFtZTYwOTU2NTY3._V1_.jpg",
        valor_unitario: 24.50
    },
    {
        nome: "Parasita",
        sinopse: "A ganância e a discriminação de classe ameaçam a relação simbiótica recém-formada entre a rica família Park e o clã indigente Kim.",
        duracao: 132,
        data_lancamento: new Date("2019-11-08"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_.jpg",
        valor_unitario: 32.90
    },
    {
        nome: "Interestelar 2 (Fictício)",
        sinopse: "Continuação fictícia para completar 30 itens, onde a humanidade explora novas galáxias.",
        duracao: 150,
        data_lancamento: new Date("2026-05-20"),
        data_relancamento: null,
        foto_capa: "https://example.com/interstellar2.jpg",
        valor_unitario: 35.00
    },
    {
        nome: "O Rei Leão",
        sinopse: "O príncipe leão Simba e seu pai são alvo de seu tio amargo, que quer ascender ao trono ele mesmo.",
        duracao: 88,
        data_lancamento: new Date("1994-06-24"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BYTYxNGMyZTYtMjE3MS00MzNjLWFjNmYtMDk3N2FmM2JiM2M1XkEyXkFqcGdeQXVyNjY5NDU4NzI@._V1_.jpg",
        valor_unitario: 19.90
    },
    {
        nome: "De Volta para o Futuro",
        sinopse: "Marty McFly, um estudante do ensino médio de 17 anos, é acidentalmente enviado trinta anos para o passado em um DeLorean que viaja no tempo.",
        duracao: 116,
        data_lancamento: new Date("1985-07-03"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg",
        valor_unitario: 20.00
    },
    {
        nome: "O Exterminador do Futuro 2: O Julgamento Final",
        sinopse: "Um ciborgue, idêntico ao que falhou em matar Sarah Connor, deve agora proteger seu filho adolescente, John Connor, de um ciborgue mais avançado e poderoso.",
        duracao: 137,
        data_lancamento: new Date("1991-07-03"),
        data_relancamento: null,
        foto_capa: "https://m.media-amazon.com/images/M/MV5BMGU2NzRmZjUtOGUxYS00ZjdjLWEwZWItY2NlM2JhNjkxNTFmXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_.jpg",
        valor_unitario: 22.00
    }
];

async function main() {
    console.log(`Start seeding ...`);

    // Limpar tabela antes de inserir para evitar duplicatas massivas se rodar várias vezes
    // Com Prisma 5 podemos usar o deleteMany
    await prisma.filme.deleteMany({});
    console.log('Deleted all previous movies.');

    for (const filme of filmes) {
        const result = await prisma.filme.create({
            data: filme,
        });
        console.log(`Created movie with id: ${result.id}`);
    }
    console.log(`Seeding finished.`);
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
