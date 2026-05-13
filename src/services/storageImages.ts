import { ImageSourcePropType } from "react-native";

import { supabase } from "../../supabase";

const IMAGE_BUCKET = "image";

const getPublicImageSource = (path: string): ImageSourcePropType => {
  const { data } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path);

  return { uri: data.publicUrl };
};

export const storageImages = {
  mainLogo: getPublicImageSource("main-logo.png"),
  secondaryLogo: getPublicImageSource("secondary-logo.png"),
};
