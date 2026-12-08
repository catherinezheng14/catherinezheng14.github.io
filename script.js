const photo = document.getElementById('wnba-photo');
const game = document.querySelector('.rating-b');
const rating = document.querySelector('.rating-c');
const button = document.getElementById('game-selection');

button.addEventListener('click', nextGame);

const games = [
    {
        img: 'game-images/wnba1-300.jpg',
        srcset: 'game-images/wnba1-300.jpg 1x, game-images/wnba1-600.jpg 2x, game-images/wnba1-900.jpg 3x',
        alt: 'A photo of me at the game indicated',
        title: '#1: New York Liberty vs. Golden State Valkyries | 8/27/26',
        rating: "5 Stars! This was my very first WNBA game and I was sitting almost courtside, so obviously it was the best! We didn't win but it was still an amazing experience."
    },
    {
        img: 'game-images/wnba2-300.jpg',
        srcset: 'game-images/wnba2-300.jpg 1x, game-images/wnba2-600.jpg 2x, game-images/wnba2-900.jpg 3x',
        alt: 'A photo of me at the game indicated',
        title: '#2: New York Liberty vs. Chicago Sky | 8/29/26',
        rating: "4 Stars. We were high up so I didn't have a good view, but we won and they had a pillar with a flaming torch ignite to hype up the crowd!"
    },
    {
        img: 'game-images/wnba3-300.jpg',
        srcset: 'game-images/wnba3-300.jpg 1x, game-images/wnba3-600.jpg 2x, game-images/wnba3-900.jpg 3x',
        alt: 'A photo of me at the game indicated',
        title: '#3: New York Liberty vs. Atlanta Dream | 9/21/26',
        rating: "4.5 Stars. We got to celebrate Team USA's recent World Cup Gold Medal, since the Liberty's star player was named MVP! We didn't win, but Malala was there!"
    },
    {
        img: 'game-images/wnba4-300.jpg',
        srcset: 'game-images/wnba4-300.jpg 1x, game-images/wnba4-600.jpg 2x, game-images/wnba4-900.jpg 3x',
        alt: 'A photo of me at the game indicated',
        title: '#4: New York Liberty vs. Atlanta Dream | 9/23/26',
        rating: "3.5 Stars. We were high up and I was late to this game because I went into the wrong subway entrance. We also didn't win, and Ellie the Elephant did a performance as Mariah Carey and I thought it was the real Mariah Carey, but it wasn't."
    },
    {
        img: 'game-images/wnba5-300.jpg',
        srcset: 'game-images/wnba5-300.jpg 1x, game-images/wnba5-600.jpg 2x, game-images/wnba5-900.jpg 3x',
        alt: 'A photo of me at the game indicated',
        title: '#5: New York Liberty vs. Minnesota Lynx | 9/29/26',
        rating: "5 Stars! Not only did I have great seats, but the #8 seeded Liberty beat the #1 seeded Lynx in the playoffs! It was a great game and I was so happy to be in the crowd during that experience."
    }
];

let currentGame = 0;

function nextGame() {
    currentGame = (currentGame + 1) % games.length;

    photo.src = games[currentGame].img;
    photo.srcset = games[currentGame].srcset || ''; 
    photo.alt = games[currentGame].alt;
    game.textContent = games[currentGame].title;
    rating.textContent = games[currentGame].rating;
}