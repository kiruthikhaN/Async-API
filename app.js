/* fetch (api).then((data)=>{
        return data.json()
    }).then((data)=>{
        console.log(data)
    }) */

    /* fetch (api).then(data=> data.json()).then(data=>{
        console.log(data)
    }) */
         
        
   let api= 'https://www.omdbapi.com/?apikey=becc71b5&t=';
            let title = document.querySelector('#title');
            let desc = document.querySelector('#desc');
            let actors = document.querySelector('#actors');
            let directors = document.querySelector('#directors');  
            let awards = document.querySelector('#awards');
            let collection = document.querySelector('#collection'); 
            let ln = document.querySelector('#ln');
            let genre = document.querySelector('#genre');
            let poster = document.querySelector('#poster');
            let ratings = document.querySelector('#ratings');
            let container = document.querySelector('#container');
            let error = document.getElementById('error')
            let suggestion = document.getElementById('suggestion')

            container.classList.add('hidden');
            
         function search(){
                let movieInput= document.querySelector('#movieName');
                let query =api+ movieInput.value;
                container.classList.remove('hidden');

            fetch(query).then(data=> data.json()).then(data=>{
                    
                    if(data.Response==="False"){
                    error.innerText="Movie Not Found! Please Try Again";
                    container.classList.add('hidden');
                
                } 
                else {
                title.innerText=data.Title;
                desc.innerText=data.Plot;
                actors.innerText=data.Actors;
                directors.innerText=data.Director;
                genre.innerText=data.Genre;
                awards.innerText=data.Awards;
                collection.innerText=data.BoxOffice;
                ln.innerText=data.Language;
                poster.src=data.Poster;
                ratings.innerText=data.imdbRating;
                container.classList.remove('hidden');
                
                let rating = parseFloat(data.imdbRating);
                if(rating > 7){
                    suggestion.innerText = 'Worth Watching';
                }
                else if(rating > 6 && rating <= 7){
                    suggestion.innerText = 'Average Movie';
                }
                else{
                    suggestion.innerText = 'Not Worth Watching';
                }
            }
        })
        
    }         

                