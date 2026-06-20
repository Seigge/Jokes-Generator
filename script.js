const btn = document.querySelector('button');
const jokeForm = document.getElementById('joke')


const generateJoke = () => {
    const joke = new XMLHttpRequest();
    joke.open('GET', 'https://api.chucknorris.io/jokes/random')

    joke.onreadystatechange = function () {
        if(this.readyState === 4) {
            if(this.status === 200){
                jokeForm.innerHTML = JSON.parse(this.responseText).value
            } else {
                jokeForm.innerHTML = 'Something went wrong'
            }
        }
    }
    joke.send()
}

btn.addEventListener('click', generateJoke);
document.addEventListener('DOMContentLoaded', generateJoke)