"use client";

import { ReactNode } from "react";
import { Box, Chip, Slide, Typography } from "@mui/material";
import LocalMoviesOutlinedIcon from "@mui/icons-material/LocalMoviesOutlined";

interface SectionDividerProps {
    title: string;
    icon?: ReactNode;
    loading?: boolean;
    align?: "left" | "center" | "right";
    color?: string;
    className?: string;
}

const Divider = ({
    title,
    icon = <LocalMoviesOutlinedIcon />,
    loading = true,
    align = "center",
    color = "#e11d48",
    className = "",
}: SectionDividerProps) => {
    return (
        <Slide
            direction="down"
            in={loading}
            timeout={600}
            mountOnEnter
            unmountOnExit
        >
            <Box className={`my-8 w-full ${className}`}>
                <Box className="flex w-full items-center gap-3">

                    {/* خط سمت راست */}
                    <Box
                        className="h-px flex-1"
                        sx={{
                            background: `linear-gradient(to left, transparent, ${color}80)`,
                        }}
                    />

                    {/* عنوان */}
                    <Chip
                        icon={icon as React.ReactElement}
                        label={
                            <Typography
                                component="span"
                                className="!font-medium !text-sm sm:!text-base"
                                sx={{ color: "#fff" }}
                            >
                                {title}
                            </Typography>
                        }
                        sx={{
                            height: 42,
                            px: 1.5,
                            borderRadius: "10px",
                            backgroundColor: "#1c1c24",
                            border: `1px solid ${color}80`,
                            color: "#fff",
                            boxShadow: `0 0 15px ${color}20`,
                            "& .MuiChip-icon": {
                                color,
                                fontSize: 21,
                            },
                            "& .MuiChip-label": {
                                px: 1,
                            },
                        }}
                    />

                    {/* خط سمت چپ */}
                    <Box
                        className="h-px flex-1"
                        sx={{
                            background: `linear-gradient(to right, transparent, ${color}80)`,
                        }}
                    />

                </Box>
            </Box>
        </Slide>
    );
};

export default Divider;
