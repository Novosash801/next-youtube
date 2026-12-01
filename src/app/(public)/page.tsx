import { Suspense } from "react";

import HomeScreen from "@/screen/HomeScreen";
import { getVideos } from "@/shared/server/videos";

const HomePage = async () => {
  const videosData = await getVideos();

  return (
    <Suspense fallback={<div>Загрузка...</div>}>
      <HomeScreen videosData={videosData} />
    </Suspense>
  );
};

export default HomePage;
