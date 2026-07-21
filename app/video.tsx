import { Text, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';

const videoSource =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

  const videoSourceLocal = require ('../assets/video/gedepangrango.mp4')

export default function Video() {

const player = useVideoPlayer(videoSource, player => {
    player.loop = true;
    player.play();
  });

  const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });

    return (
        <SafeAreaView>
            <Text>Video</Text>
            <VideoView style={{ width: 350, height: 275 }} player={player} allowsFullscreen allowsPictureInPicture />

            <Button
          title={isPlaying ? 'Pause' : 'Play'}
          onPress={() => {
            if (isPlaying) {
              player.pause();
            } else {
              player.play();
            }
          }}
        />
        </SafeAreaView>
    )
}