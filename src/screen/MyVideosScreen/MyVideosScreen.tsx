'use client"';

import { GetAllVideosDto } from "@/shared/types/serverTypes";
import VideosList from "@/widgets/VideosLIst";

import styles from "./MyVideosScreen.module.css";

type MyVideoScreenProps = {
  videos: GetAllVideosDto["videos"];
};

const MyVideosScreen = ({ videos }: MyVideoScreenProps) => {
  return (
    <div className={styles.container}>
      <VideosList videos={videos} />
    </div>
  );
};

export default MyVideosScreen;
