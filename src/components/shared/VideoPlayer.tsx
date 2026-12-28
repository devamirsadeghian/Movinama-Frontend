"use client";

import { useEffect, useRef } from "react";

import {
    VideoPlayer as Player,
    VideoSkin,
    Video,
} from "@videojs/react/video";

import "@videojs/react/video/skin.css";

interface VideoPlayerProps {
    src: string;
    poster?: string;
}

export default function VideoPlayer({
                                        src,
                                        poster,
                                    }: VideoPlayerProps) {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        return () => {
            const video = videoRef.current;

            if (video) {
                video.pause();
                video.removeAttribute("src");
                video.load();
            }
        };
    }, []);

    return (
        <div className="w-full overflow-hidden rounded-xl bg-black">
            <Player>
                <VideoSkin
                    style={{
                        width: "100%",
                        aspectRatio: "16 / 9",
                    }}
                >
                    <Video
                        ref={videoRef}
                        src={src}
                        poster={poster}
                        playsInline
                    />
                </VideoSkin>
            </Player>
        </div>
    );
}
