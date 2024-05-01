class MyHeader extends HTMLElement {
	connectedCallback() {
		this.innerHTML =

		`
		<div class="container">
        <div class="logo-container">
            <div class="logo"><img style="height:100%" src = "assets/microbarwhite.png"> </div>
            <div class="logo-bar">
                <div class="tagline"><button class = "menu" ><i class="fa fa-instagram" style="font-size:36px; color:white;"></i></button></div>
                <div class="tagline"><button class = "menu" ><i class="fa fa-twitter" style="font-size:36px; color:white;"></i></button></div>
                <div class="toggle"><button class = "menu" ><i class="fa fa-bars" style="font-size:36px;color:white;"></i></button></div>
            </div>
        </div>
        <div class="overlay">
            <div class="whitespace"></div>
            <div class="discover item">
                <div class="col-3"><p>// &nbsp;&nbsp; discover</p></div>
                <div class="col-2">
                    <div class="link"><a href="index.html">home</a></div>
                    <div class="link"><a href="mainline.html">mainline</a></div>
                    <div class="link"><a href="quickstrike.html">quickstrike</a></div>
                    <div class="link"><a href="liveresin.html">live resin</a></div>
                    <div class="link"><a href="dual.html">dual</a></div>
                </div>
            </div>
             <div class="discover item">
                <div class="col-1"><p>// &nbsp;&nbsp; flavors</p></div>
                <div class="col-2">
                    <div class="link"><a href="strawberryfields.html">strawberry fields</a></div>
                    <div class="link"><a href="mangosunset.html">mango sunset</a></div>
                    <div class="link"><a href="blueberrykush.html">blueberry kush</a></div>
                    <div class="link"><a href="pinklemonade.html">pinklemonade</a></div>
                    <div class="link"><a href="watermelonmimosa.html">watermelon mimosa</a></div>
                    <div class="link"><a href="pinklychee.html">pink lychee</a></div>
                </div>
                  <div class="col-2">
                    <div class="link"><a href="peachdriver.html">peach driver</a></div>
                    <div class="link"><a href="orangetangie.html">orange tangie</a></div>
                    <div class="link"><a href="lemondiesel.html">lemon diesel</a></div>
                    <div class="link"><a href="limehaze.html">lime sorbet haze</a></div>
                    <div class="link"><a href="pineappleexpress.html">pineapple express</a></div>
                </div>
            </div>
            <div class="connect item">
                <div class="col-1"><p>// &nbsp;&nbsp; connect</p></div>
                <div class="col-2">
                    <span><a href="#">twitter</a></span>
                    <span>&nbsp;/&nbsp;</span>
                    <span><a href="#">discord</a></span>
                    <span>&nbsp;/&nbsp;</span>
                    <span><a href="#">instagram</a></span>
                    <span>&nbsp;/&nbsp;</span>
                    <span><a href="#">youtube</a></span>
                </div>
            </div>
            <div class="legal item">
                <div class="col-1"><p>// &nbsp;&nbsp; legal</p></div>
                <div class="col-2">
                    <span><a href="#">terms & conditions</a></span>
                    <span>&nbsp;/&nbsp;</span>
                    <span><a href="#">privacy policy</a></span>
                </div>
            </div>
        </div>
    </div>

    `

	}
}

customElements.define('my-header', MyHeader)