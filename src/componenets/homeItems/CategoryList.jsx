import "./CategoryList.css";

const CategoryList = () => {
  return (
    <section className="mt-10">
      <h3 className="section-title">Job Category List</h3>
      <p id="what-i-do-description" className="section-description">
        I have more than 10 years experience building software for clients all
        over the world.
      </p>
      <div className="skill-container">
        <div className="skill">
          <img src="image/icons/js.png" alt="JavaScript" />
          <h3 className="skill-title">Vanilla JavaScript</h3>
          <p className="skill-description">
            List skill/technologies here. You can change the icon above to any
            of the 1500+ FontAwesome free icons available. Aenean commodo ligula
            eget dolor.
          </p>
        </div>
        <div className="skill">
          <img src="image/icons/react.png" alt="React" />
          <h3 className="skill-title">React</h3>
          <p className="skill-description">
            List skill/technologies here. You can change the icon above to any
            of the 1500+ FontAwesome free icons available. Aenean commodo ligula
            eget dolor.
          </p>
        </div>
        <div className="skill">
          <img src="image/icons/nodejs.png" alt="Node.js" />
          <h3 className="skill-title">Node.js</h3>
          <p className="skill-description">
            List skill/technologies here. You can change the icon above to any
            of the 1500+ FontAwesome free icons available. Aenean commodo ligula
            eget dolor.
          </p>
        </div>
        <div className="skill">
          <img src="image/icons/mongo.png" alt="MongoDB" />
          <h3 className="skill-title">MongoDB</h3>
          <p className="skill-description">
            List skill/technologies here. You can change the icon above to any
            of the 1500+ FontAwesome free icons available. Aenean commodo ligula
            eget dolor.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CategoryList;
