import img from '../../../../../src/assets/images/logos/brandguide-liberty-0127-1@2x.png';

const Logo = () => {
  return (
    <div className="flex flex-col items-center justify-center my-4">
      <img loading="lazy" alt="logo" src={img} className={'size-24 object-cover'} />
      <h1 className="text-2xl font-bold">Sales Planner Admin</h1>
    </div>
  );
};

export default Logo;
