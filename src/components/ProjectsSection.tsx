import React, { useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import onlineImage from "../assets/images/online.png";
import appEventImage from "../assets/images/appEvent.png";
import portfolioImage from "../assets/images/portfolio.png";
import movielibraryImage from "../assets/images/frontpage-v1.png";
import wikiImage from "../assets/images/wiki.png";
import hotelImage from "../assets/images/hotel.png";
import RealmImage from "../assets/images/Realm.png";
import PokebaseImage from "../assets/images/Pokebase.png";

type CardPosition = {
  x: number;
  y: number;
};

type LayoutConfig = {
  cardWidth: number;
  cardHeight: number;
  height: number;
  positions: CardPosition[];
  rotations: number[];
};

type DragBounds = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

const STAGE_PADDING = 28;
const DRAG_BLEED_X = 320;
const DRAG_BLEED_Y = 220;
const NOTE_CLASSES = [
  "bg-[#f6ef9d]",
  "bg-[#f9d8a7]",
  "bg-[#f6c7c7]",
  "bg-[#cdeccf]",
  "bg-[#cde1f5]",
  "bg-[#e6d3f7]",
];
const PIN_CLASS = "bg-[#d94b4b]";

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const getDesktopPresetPositions = (
  cardCount: number,
  boardWidth: number,
  cardWidth: number
): CardPosition[] => {
  const leftX = 18;
  const centerX = Math.max((boardWidth - cardWidth) / 2 - 6, 0);
  const rightX = Math.max(boardWidth - cardWidth - 22, 0);

  const presets: CardPosition[] = [
    { x: leftX, y: 34 },
    { x: centerX, y: 82 },
    { x: rightX, y: 48 },
    { x: leftX + 14, y: 428 },
    { x: centerX + 34, y: 486 },
    { x: rightX + 6, y: 346 },
  ];

  return Array.from({ length: cardCount }, (_, index) =>
    presets[index] ?? presets[presets.length - 1]
  );
};

const DESKTOP_ROTATIONS = [-4, 4, -2, 3, -5, 2];
const TABLET_ROTATIONS = [-3, 2, -2, 4, -4, 2];
const MOBILE_ROTATIONS = [-2, 2, -1, 2, -2, 1];

const getDragBounds = (
  containerWidth: number,
  containerHeight: number,
  cardWidth: number,
  cardHeight: number
): DragBounds => ({
  minX: -cardWidth + 80,
  maxX: Math.max(containerWidth + DRAG_BLEED_X, 0),
  minY: -cardHeight + 80,
  maxY: Math.max(containerHeight + DRAG_BLEED_Y, 0),
});

const getLayoutConfig = (cardCount: number, containerWidth: number): LayoutConfig => {
  if (containerWidth <= 0) {
    return {
      cardWidth: 320,
      cardHeight: 440,
      height: 560,
      positions: [],
      rotations: [],
    };
  }

  const isMobile = containerWidth < 640;
  const isTablet = containerWidth < 1024;
  const isDesktop = !isMobile && !isTablet;
  const gap = isMobile ? 30 : isTablet ? 34 : 40;
  const boardWidth = Math.max(containerWidth - STAGE_PADDING * 2, 260);
  const desktopCardWidth = clamp(Math.floor((boardWidth - gap * 2) / 3), 260, 320);
  const cardWidth = isMobile
    ? Math.max(Math.min(containerWidth - 16, 360), 260)
    : isTablet
      ? 320
      : desktopCardWidth;
  const cardHeight = isMobile ? 500 : 430;
  const adjustedBoardWidth = Math.max(containerWidth - STAGE_PADDING * 2, cardWidth);
  const columns = isMobile ? 1 : isTablet ? 2 : 3;
  if (!isMobile && !isTablet && cardCount <= 6) {
    const presetPositions = getDesktopPresetPositions(cardCount, adjustedBoardWidth, cardWidth).map(
      (position) => ({
        x: clamp(STAGE_PADDING + position.x, 0, Math.max(containerWidth - cardWidth, 0)),
        y: STAGE_PADDING + position.y,
      })
    );
    const maxBottom = presetPositions.reduce(
      (max, position) => Math.max(max, position.y + cardHeight),
      0
    );

    return {
      cardWidth,
      cardHeight,
      height: maxBottom + STAGE_PADDING,
      positions: presetPositions,
      rotations: DESKTOP_ROTATIONS.slice(0, cardCount),
    };
  }

  const rowHeight = isMobile ? 560 : isTablet ? 500 : 560;
  const rotations = isTablet ? TABLET_ROTATIONS : MOBILE_ROTATIONS;
  const positions = Array.from({ length: cardCount }, (_, index) => {
    const row = Math.floor(index / columns);
    const column = index % columns;
    const cardsInRow = Math.min(columns, cardCount - row * columns);
    const rowWidth = cardsInRow * cardWidth + (cardsInRow - 1) * gap;
    const startX = Math.max((adjustedBoardWidth - rowWidth) / 2, 0);
    const jitterX = isMobile ? 0 : isDesktop ? 0 : (index % 2 === 0 ? -10 : 10);
    const jitterY = isMobile ? row * 8 : isDesktop ? 0 : (index % 2 === 0 ? 0 : 24);

    return {
      x: clamp(
        STAGE_PADDING + startX + column * (cardWidth + gap) + jitterX,
        0,
        Math.max(containerWidth - cardWidth, 0)
      ),
      y: STAGE_PADDING + row * rowHeight + jitterY,
    };
  });
  const maxBottom = positions.reduce(
    (max, position) => Math.max(max, position.y + cardHeight),
    0
  );

  return {
    cardWidth,
    cardHeight,
    height: maxBottom + STAGE_PADDING,
    positions,
    rotations: Array.from(
      { length: cardCount },
      (_, index) => rotations[index % rotations.length]
    ),
  };
};

const projects = [
  {
    title: "Online Linjeforening for informatikk",
    description:
      "Online NTNU is the official website of the informatics student association at NTNU Trondheim. It serves as a hub where students can find information about events, job opportunities, and association activities.",
    imageUrl: onlineImage,
    githubUrl: "https://github.com/dotkom/monoweb",
    siteUrl: "https://online.ntnu.no/",
    technologies: ["React", "CSS", "Javascript", "Typescript", "Tailwind"],
  },
  {
    title: "AppEvent",
    description:
      "Project from TDT4140: AppEvent is designed to simplify event planning and participation. It allows users to create, manage, and join both public and private events, as well as discovering new events, tracking attendees, and engaging through comments.",
    imageUrl: appEventImage,
    githubUrl: "https://github.com/jennicaduong/AppEvent",
    technologies: ["React", "CSS", "Typescript", "Vite"],
  },
    {
    title: "Hotelbooking app",
    description:
      "Project from TDT4100 (object-oriented programming for first-year students): HotelProjectApp is a hotel booking application that allows users to select a hotel chain, location, room, and specify the number of guests before booking.",
    imageUrl: hotelImage,
    githubUrl: "https://github.com/jennicaduong/hotelbooking-app-TDT4100",
    technologies: ["Java", "JUnit"],
  },
  {
    title: "Realm",
    description:
      "Project from IT2810: Realm is a concept project focused on creating a clean and social space where users can discover, organize, and share reviews and ratings of games.",
    imageUrl: RealmImage,
    githubUrl: "",
    siteUrl: "",
    technologies: ["React", "Typescript", "GraphQL", "Apollo", "PostgreSQL, Prisma"],
  },
  {
    title: "PokéBase",
    description:
      "Project from IT2810: PokéBase is a playful pokedex-inspired website where users can browse, search, and explore pokémon by type and favorites.",
    imageUrl: PokebaseImage,
    githubUrl: "",
    siteUrl: "",
    technologies: ["React", "Typescript", "TanStack Query", "Vite"],
  },
  {
    title: "Online Wiki",
    description:
      "Online Wiki is an open-source knowledge base used by informatics students to share, organize, and access information about the Linjeforening's activities, groups, projects, and resources.",
    imageUrl: wikiImage,
    githubUrl: "https://github.com/dotkom/wiki",
    siteUrl: "https://wiki.online.ntnu.no/",
    technologies: ["Astro", "MDX_Markdown", "Javascript", "Typescript", "CSS"],
  },
  {
    title: "MovieLibrary",
    description:
      "Project from IT1901: The Movie Library application is designed to assist librarians in maintaining an organized system for managing movie lending. It serves as both a self-checkout and self-check-in platform for liberian to handle borrow or return movies.",
    imageUrl: movielibraryImage,
    githubUrl: "https://github.com/jennicaduong/movie-library-IT1901",
    technologies: ["Java", "Springboot", "Maven"],
  },
    {
    title: "My Portfolio website",
    description:
      "My Portfolio website as a personal project made for fun to showcase my skills, projects and creativity! <3",
    imageUrl: portfolioImage,
    githubUrl: "https://github.com/jennicaduong/portfolio",
    siteUrl: "",
    technologies: ["React", "Typescript", "Vite", "Tailwind"],
  },
];

const ProjectsSection: React.FC = () => {
  const cardCount = projects.length;
  const [cardPositions, setCardPositions] = useState<CardPosition[]>([]);
  const [cardZIndices, setCardZIndices] = useState<number[]>([]);
  const [canvasWidth, setCanvasWidth] = useState(0);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const nextZIndexRef = useRef(1);
  const dragStateRef = useRef<{
    index: number;
    pointerId: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  useEffect(() => {
    const canvasElement = canvasRef.current;

    if (!canvasElement) {
      return undefined;
    }

    const updateWidth = () => {
      setCanvasWidth(canvasElement.getBoundingClientRect().width);
    };

    updateWidth();

    const resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(canvasElement);

    return () => resizeObserver.disconnect();
  }, []);

  const layout = getLayoutConfig(cardCount, canvasWidth);

  useEffect(() => {
    if (layout.positions.length === 0) {
      return;
    }

    setCardPositions(layout.positions);
  }, [cardCount, canvasWidth]);

  useEffect(() => {
    setCardZIndices((previousZIndices) => {
      const nextZIndices = Array.from(
        { length: cardCount },
        (_, index) => previousZIndices[index] ?? index + 1
      );

      nextZIndexRef.current =
        nextZIndices.length > 0 ? Math.max(...nextZIndices) + 1 : 1;

      return nextZIndices;
    });
  }, [cardCount]);

  useEffect(() => {
    if (draggingIndex === null) {
      return undefined;
    }

    const handlePointerMove = (event: PointerEvent) => {
      const dragState = dragStateRef.current;
      const canvasElement = canvasRef.current;

      if (!dragState || dragState.pointerId !== event.pointerId || !canvasElement) {
        return;
      }

      const canvasRect = canvasElement.getBoundingClientRect();
      const dragBounds = getDragBounds(
        canvasWidth,
        layout.height,
        layout.cardWidth,
        layout.cardHeight
      );
      const nextX = clamp(
        event.clientX - canvasRect.left - dragState.offsetX,
        dragBounds.minX,
        dragBounds.maxX
      );
      const nextY = clamp(
        event.clientY - canvasRect.top - dragState.offsetY,
        dragBounds.minY,
        dragBounds.maxY
      );

      setCardPositions((previousPositions) =>
        previousPositions.map((position, index) =>
          index === dragState.index ? { x: nextX, y: nextY } : position
        )
      );
    };

    const stopDragging = (event: PointerEvent) => {
      const dragState = dragStateRef.current;

      if (!dragState || dragState.pointerId !== event.pointerId) {
        return;
      }

      dragStateRef.current = null;
      setDraggingIndex(null);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
    };
  }, [draggingIndex, canvasWidth, layout.cardHeight, layout.cardWidth, layout.height]);

  const handleDragStart =
    (index: number) => (event: React.PointerEvent<HTMLDivElement>) => {
      const canvasElement = canvasRef.current;
      const currentPosition = cardPositions[index];

      if (!canvasElement || !currentPosition) {
        return;
      }

      const canvasRect = canvasElement.getBoundingClientRect();

      dragStateRef.current = {
        index,
        pointerId: event.pointerId,
        offsetX: event.clientX - canvasRect.left - currentPosition.x,
        offsetY: event.clientY - canvasRect.top - currentPosition.y,
      };

      setCardZIndices((previousZIndices) => {
        const nextZIndices = [...previousZIndices];
        nextZIndices[index] = nextZIndexRef.current;
        nextZIndexRef.current += 1;
        return nextZIndices;
      });
      setDraggingIndex(index);
      event.preventDefault();
    };

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 overflow-visible"
    >
      <h2 className="text-3xl font-bold mb-6">my projects</h2>

      <div
        ref={canvasRef}
        className="relative overflow-visible"
        style={{ minHeight: `${layout.height}px`, height: `${layout.height}px` }}
      >
        <div
          className="pinboard pointer-events-none absolute inset-x-0 rounded-[28px]"
          style={{ top: `${STAGE_PADDING}px`, bottom: `${STAGE_PADDING}px` }}
        />
        {projects.map((p, index) => (
          <div
            key={index}
            className="absolute left-0 top-0"
            style={{
              width: `${layout.cardWidth}px`,
              transform: `translate(${cardPositions[index]?.x ?? 0}px, ${cardPositions[index]?.y ?? 0}px) rotate(${layout.rotations[index] ?? 0}deg) scale(${draggingIndex === index ? 1.02 : 1})`,
              zIndex: cardZIndices[index] ?? index + 1,
              transition:
                draggingIndex === index
                  ? "none"
                  : "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
              willChange: "transform",
            }}
          >
            <ProjectCard
              title={p.title}
              description={p.description}
              imageUrl={p.imageUrl}
              technologies={p.technologies}
              className="h-full"
              isDragging={draggingIndex === index}
              noteClassName={NOTE_CLASSES[index % NOTE_CLASSES.length]}
              pinClassName={PIN_CLASS}
              onPointerDown={handleDragStart(index)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
