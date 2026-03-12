// console.log('hello world');

const express = require('express');
const app = express();
const port = 2000

const music = [
    {
        Artist: "The Weekend",
        Title: "Blinding Lights",
        Link: "https://www.youtube.com/watch?v=4NRXx6U8ABQ",
        Duration: "3:20mins",
        Image: "https://upload.wikimedia.org/wikipedia/en/e/e6/The_Weeknd_-_Blinding_Lights.png"
    },

    {
        Artist: "Rema",
        Title: "Calm Down",
        Link: "https://www.youtube.com/watch?v=CQLsdm1ZYAw",
        Duration: "3:40mins",
        Image: "https://en.wikipedia.org/wiki/Calm_Down_(Rema_song)#/media/File:Rema_-_Calm_Down.png"
    },

    {
        Artist: "Miley Cyrus",
        Title: "Flowers",
        Link: "https://www.youtube.com/watch?v=G7KNmW9a75Y",
        Duration: "3:20mins",
        Image: "https://borderlinemusic.com/cdn/shop/products/flowescoversmallrmileyCD_1024x1024.jpg?v=1677811822"
    },

    {
        Artist: "Burna Boy",
        Title: "Boys",
        Link: "https://www.google.com/search?q=https://www.youtube.com/watch%3Fv%3Dx0XEEvDkG9Q",
        Duration: "2:33mins",
        Image: "https://www.youtube.com/watch?v=cdsUfPdEvY4"
    },

    {
        Artist: "Taylor Swift",
        Title: "Anti-hero",
        Link: "https://www.youtube.com/watch?v=b1kbLwvqugk",
        Duration: "3:20mins",
        Image: "https://upload.wikimedia.org/wikipedia/en/b/b9/Taylor_Swift_-_Anti-Hero.png"
    },

    {
        Artist: "Asake",
        Title: "Lonely At The Top",
        Link: "https://www.google.com/search?q=https://www.youtube.com/watch%3Fv%3DwqzK8i_SjWM",
        Duration: "2:37mins",
        Image: "https://cdn-images.dzcdn.net/images/cover/57c1ee5810247893a3fc33500c08d5b8/500x500-000000-80-0-0.jpg"
    },

    {
        Artist: "Harry Styles",
        Title: "As it was",
        Link: "https://www.youtube.com/watch?v=H5v3kku4y6Q",
        Duration: "2:47mins",
        Image: "https://makerhouse.com/cdn/shop/files/HarryStylesAsItWas.jpg?v=1694438927&width=832"
    },

    {
        Artist: "Dua Lipa",
        Title: "Houdini",
        Link: "https://www.youtube.com/watch?v=suAR1PYFNYA",
        Duration: "3:05mins",
        Image: "https://upload.wikimedia.org/wikipedia/en/a/a0/Dua_Lipa_-_Houdini.png"
    },

        {
        Artist: "ED Sheran",
        Title: "Bad Habits",
        Link: "https://www.youtube.com/watch?v=orJSJGHjBLI",
        Duration: "3:51mins",
        Image: "https://upload.wikimedia.org/wikipedia/en/2/2e/Ed_Sheeran_-_Bad_Habits_2.png"
    },

        {
        Artist: "Tyla",
        Title: "Water",
        Link: "https://www.google.com/search?q=https://www.youtube.com/watch%3Fv%3DX0S0Qk1wKGI",
        Duration: "3:20mins",
        Image: "https://coverartarchive.org/release/45c03df3-3500-44dc-a4ac-7b843f4c5030/36775204811.jpg"
    }
]

app.listen(port, ()=>{
    console.log('hello');
    
})

app.get('/music', (req, res)=>{

    res.send(music)
})
