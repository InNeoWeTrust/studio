
"use client";

import type { FC } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { LessonTopic } from "@/lib/lessons-data";

interface LessonCardProps {
  lesson: LessonTopic;
  progress: number;
}

export const LessonCard: FC<LessonCardProps> = ({ lesson, progress }) => {
  const isCompleted = progress === 100;
  const isStarted = progress > 0 && progress < 100;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all hover:shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-primary/10 text-primary rounded-lg">
                {lesson.icon}
            </div>
            <CardTitle className="text-lg font-bold">{lesson.title}</CardTitle>
        </div>
        <CardDescription>{lesson.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="space-y-2">
            <Progress value={progress} />
            <p className="text-xs text-muted-foreground text-right">{progress}% Complete</p>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/50 p-4">
        {isCompleted ? (
             <Button className="w-full" variant="outline">Review Lesson</Button>
        ) : isStarted ? (
            <Button className="w-full">Continue Lesson</Button>
        ) : (
            <Button className="w-full">Start Lesson</Button>
        )}
      </CardFooter>
    </Card>
  );
};
