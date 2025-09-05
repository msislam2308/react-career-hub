import Banner from "./homeItems/Banner";
import CategoryList from "./homeItems/CategoryList";
import FeatureJobs from "./homeItems/FeatureJobs";

const Home = () => {
  return (
    <div className="text-center">
      <Banner />
      <CategoryList />
      <FeatureJobs />
    </div>
  );
};

export default Home;
