import Lottie from "lottie-react";
import loaderAnimation from "../assets/Movie Theatre.json";

export const Loader = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-900">
      <Lottie
        animationData={loaderAnimation}
        loop
        autoplay
        style={{ height: 250, width: 250 }}
      />
    </div>
  );
};
