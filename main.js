const sideIcons = document.querySelectorAll(".weather-sidebar img");

const overlayCard = document.getElementById("overlayCard");

sideIcons.forEach((icon) => {
  icon.addEventListener("click", () => {
    const nav = icon.dataset.nav;

    // HOME

    if (nav === "home") {
      overlayCard.classList.remove("show");

      overlayCard.innerHTML = "";
    }

    // LOCATION

    if (nav === "location") {
      overlayCard.classList.add("show");

      overlayCard.innerHTML = `


<div class="menu-card location-card">


<h1>Location</h1>

    <div class="loca-map">
         <img src="images/map/google-map.png" alt="">
    </div>


</div>


`;
    }

    // DETAILS

    if (nav === "details") {
      overlayCard.classList.add("show");

      overlayCard.innerHTML = `



<div class="menu-card details-card">


<h1>Weather Details</h1>



<div class="weather-info">


<h3>
18:20
</h3>


<p>
Suggestions for your day
</p>




<div class="weather-row">

<span>
Temperature
</span>


<strong>
14°
</strong>


</div>





<div class="weather-row">

<span>
Feels Like
</span>


<strong>
10°
</strong>


</div>





<div class="weather-row">


<span>
Cloud Cover
</span>


<strong>
Cloudy 94%
</strong>


</div>





<div class="weather-row">


<span>
Precipitation
</span>


<strong>
0cm
</strong>


</div>





<div class="weather-row">


<span>
Wind
</span>


<strong>
E 15 km/h
</strong>


</div>











<div class="weather-row">


<span>
AQI
</span>


<strong>
144 Poor
</strong>


</div>




</div>


</div>


`;
    }

    // FAVOURITES

    if (nav === "fav") {
      overlayCard.classList.add("show");

      overlayCard.innerHTML = `


<div class="menu-card favourite-card">


<h1>
Favourite Places
</h1>



<div class="place-card">


<h3>
Soweto, Gauteng
</h3>


<p>
🌥 Mostly cloudy
</p>


<h2>
13° 
</h2>


<p>
17°  | 💨 12 km/h | 1%
</p>


</div>





<div class="place-card">


<h3>
Pretoria, Gauteng
</h3>


<p>
☁ Cloudy
</p>


<h2>
15°
</h2>


<p>
19° | 💨 &lt;10 km/h | 2%
</p>


</div>









`;
    }

    // SETTINGS

    if (nav === "setting") {
      overlayCard.classList.add("show");

      overlayCard.innerHTML = `


<div class="menu-card settings-card">


<h1>
Settings
</h1>




<div class="setting-box">


<h3>
General
</h3>


<p>
Privacy statement
</p>


<p>
Terms of use
</p>


<p>
Credits
</p>


<p>
About
</p>


</div>







<div class="setting-box">


<h3>
Options
</h3>



<p>
Edition:
South Africa (English)
</p>


<p>
Choose a mode
</p>



<button>
Light
</button>


<button>
Dark
</button>


<button>
Windows Default
</button>


</div>











`;
    }
  });
});
