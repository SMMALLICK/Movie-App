const movies = [
  {
    id: 533535,
    title: "Deadpool & Wolverine",
    release_date: "2024-07-24",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/yDHYTfA3R0jFYba16jBB1ef8oIt.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    category: "Action",
  },
  {
    id: 718821,
    title: "Twisters",
    release_date: "2024-07-10",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/58D6ZAvOKxlHjyX9S8qNKSBE9Y.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/pjnD08FlMAIXsfOLKQbvmO0f0MD.jpg",
    category: "Thriller",
  },
  {
    id: 1022789,
    title: "Inside Out 2",
    release_date: "2024-06-11",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/stKGOm8UyhuLPR9sZLjs5AkmncA.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    category: "Animation",
  },
  {
    id: 519182,
    title: "Despicable Me 4",
    release_date: "2024-06-20",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/lgkPzcOSnTvjeMnuFzozRO5HHw1.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/wWba3TaojhK7NdycRhoQpsG0FaH.jpg",
    category: "Animation",
  },
  {
    id: 573435,
    title: "Bad Boys: Ride or Die",
    release_date: "2024-06-05",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/3q01ACG0MWm0DekhvkPFCXyPZSu.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/oGythE98MYleE6mZlGs5oBGkux1.jpg",
    category: "Action",
  },
  {
    id: 1160018,
    title: "Kill",
    release_date: "2024-07-03",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/okVLmXL5y18dfN2R4ufMZEGaeCd.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/m2zXTuNPkywdYLyWlVyJZW2QOJH.jpg",
    category: "Thriller",
  },
  {
    id: 762441,
    title: "A Quiet Place: Day One",
    release_date: "2024-06-26",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/2RVcJbWFmICRDsVxRI8F5xRmRsK.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/hU42CRk14JuPEdqZG3AWmagiPAP.jpg",
    category: "Horror",
  },
  {
    id: 831815,
    title: "Saving Bikini Bottom:",
    release_date: "2024-08-01",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/hdFIdXwS8FSN2wIsuotjW1mshI0.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/30YnfZdMNIV7noWLdvmcJS0cbnQ.jpg",
    category: "Animation",
  },
  {
    id: 1079091,
    title: "It Ends with Us",
    release_date: "2024-08-07",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/8yPSYhooj8nyBbmV3GVdLDwuE7e.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/AjV6jFJ2YFIluYo4GQf13AA1tqu.jpg",
    category: "Drama",
  },
  {
    id: 945961,
    title: "Alien: Romulus",
    release_date: "2024-08-13",
    backdrop_path:
      "https://image.tmdb.org/t/p/original/9SSEUrSqhljBMzRe4aBTh17rUaC.jpg",
    poster_path:
      "https://image.tmdb.org/t/p/original/b33nnKl1GSFbao4l3fZDDqsMx0F.jpg",
    category: "Sci-Fi",
  },
];

let dom_container = document.querySelector(".dom_container");

let action = document.querySelector("#action");
let all = document.querySelector("#all");
let triller = document.querySelector("#triller");
let animation = document.querySelector("#animation");
let horror = document.querySelector("#horror");
let drama = document.querySelector("#drama");
let sci_fi = document.querySelector("#sci_fi");

// -------------- function for movies object 
function AllMovies(film) {
  dom_container.innerHTML = film
    .map(
      (data) => `
  <div class="card">
         <img src=${data.poster_path} alt="images">
         <h3>${data.title}</h3>
         <span>${data.release_date}</span>
    </div>
  `,
    )
    .join("");
}

AllMovies(movies);

// ---------------- click button to show category 
all.addEventListener('click', function(){
  AllMovies(movies);
})
action.addEventListener("click", function () {
  let actionDets = movies.filter(function (actn) {
    return actn.category==="Action";
  });
  AllMovies(actionDets)
});
triller.addEventListener('click', function(){
 let trills = movies.filter(function(trill){
    return trill.category==="Thriller";
  })
  AllMovies(trills);
})
animation.addEventListener('click', function(){
 let animatn = movies.filter(function(animate){
    return animate.category==="Animation";
  })
  AllMovies(animatn)
})
horror.addEventListener('click', function(){
  let horr = movies.filter(function(horrors){
    return horrors.category==="Horror";
  })
  AllMovies(horr)
})
drama.addEventListener('click', function(){
  let dramas = movies.filter(function(dram){
    return dram.category==="Drama";
  })
  AllMovies(dramas)
})
sci_fi.addEventListener('click', function(){
  let Sci = movies.filter(function(scis){
    return scis.category==="Sci-Fi";
  })
  AllMovies(Sci);
})
