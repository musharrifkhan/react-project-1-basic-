const Hero = () => {
  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>

        <p>
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.
        </p>

        <div className="hero-button">
          <button>Shop Now</button>
          <button className="secondary-button">Category</button>
        </div>

        <div className="shopping">
          <p>Also Available On</p>

          <div className="brand-icon">
            <img src="/images/amazon.png" alt="amazon" width={32} height={32} />
            <img src="/images/flipkart.png" alt="flipkart" width={32} height={32}/>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <img src="/images/shoe.png" alt="shoe" width={790} height={487.06}/>
      </div>
    </main>
  );
};

export default Hero;