const express = require("express");
const app = express();
const mustacheExpress = require("mustache-express");

app.engine("html", mustacheExpress());

app.set("view engine", "html");
app.set("views", __dirname + "/views");

app.use(express.static(__dirname + "/public"));

app.get("/", function(req, res) {

/*  

  Here's some sample JSON data, with some different data types just to test. 
  
  This is where you could call an external API instead.
  
*/ 
  const sample_data = {
    company_name: "Glitch",
    is_holiday: false,
    is_coffee_fresh: true,
    template : {      
      template_name: "Mustache",
      template_url: "http://mustache.github.io/",
    },
    water_flavors: ["grapefruit", "tangerine", "berry", "mango","lime", "lemon", "cursed coconut"],
    office_playlist: [
      { song_title: "1999", song_artist: "Prince", requested_by: "Anil" },
      {
        song_title: "Don't You (Forget About Me)",
        song_artist: "Simple Minds",
        requested_by: "Steph"
      },
      { song_title: "Stutter", song_artist: "EMEFE", requested_by: "Sarah" },
      {
        song_title: "Silver Springs",
        song_artist: "Fleetwood Mac",
        requested_by: "Katie"
      }
    ]
  };
/*  
 This is where we're calling the template, and passing our sample data along.
*/ 
  res.render("index.html", sample_data);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});

