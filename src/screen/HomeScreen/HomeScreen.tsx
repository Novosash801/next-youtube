import Link from "next/link";
import cn from "classnames";

import { VIDEO_CATEGORIES } from "@/shared/constants/videoCategories";
import type { getVideos } from "@/shared/server/videos";
import VideosList from "@/widgets/VideosLIst";

import styles from "./HomeScreen.module.css";

type HomeScreenProps = {
  videosData: Awaited<ReturnType<typeof getVideos>>;
};

const HomeScreen = ({ videosData }: HomeScreenProps) => {
  const { videos, categories, categoryId } = videosData;
  const visibleCategories = VIDEO_CATEGORIES.filter(({ id }) => id === "all" || categories.includes(id));

  return (
    <div className={styles.container}>
      <div className={styles.categoriesContainer}>
        {visibleCategories.length > 0 &&
          visibleCategories.map((category) => (
            <Link
              href={category.id !== "all" ? `/${category.id}` : "/"}
              key={category.id}
              className={cn(styles.categoryLink, {
                [styles.activeCategoryLink]: category.id === categoryId,
              })}
            >
              {category.title}
            </Link>
          ))}
      </div>
      <VideosList videos={videos} />
    </div>
  );
};

export default HomeScreen;
