const express = require("express")
const app = express()
const hbs = require('express-hbs')


app.use(express.static(__dirname + "/public"));

app.set('view engine', 'hbs');

app.engine('hbs', hbs.express4({  
  defaultLayout: __dirname + '/views/layouts/main.hbs',
  partialsDir: __dirname + '/views/partials',
  layoutsDir: __dirname + '/views/layouts'
}));

const sample_data = {
  company_name: "Glitch",
  is_holiday: false,
  is_coffee_fresh: true,
  template: {
    template_name: "Handlebars",
    template_url: "https://handlebarsjs.com/"
  },
  water_flavors: [
    "grapefruit",
    "berry",
    "passion fruit",
    "lemon",
    "cursed coconut"
  ],
  office_playlist: [
    {
      song_title: "You Make My Dream",
      song_artist: "Hall & Oates",
      requested_by: "Steph"
    },
    { song_title: "Simmer", song_artist: "Hayley Williams", requested_by: "Anil" },
    {
      song_title: "You Ain't No Problem",
      song_artist: "Michael Kiwanuka",
      requested_by: "Tasha"
    }
  ]
};

/*  
 This is where we're calling the template, and passing our sample data along.
*/ 
app.get("/", function(req, res) {
  res.render("home", sample_data);
});

app.listen(3000);
