import React from "react";
import { View } from "react-native";
import { accountStyle } from "@/stylesheets/accountStyle";

interface ProgressBarProps {
    step: number;
    totalSteps: number;
}

export function ProgressBar({ step, totalSteps }: ProgressBarProps) {
    const stepsArray = Array.from({ length: totalSteps }, (_, i) => i + 1);

    return (
        <View style={accountStyle.progressContainer}>
            {stepsArray.map((s) => (
                <View
                    key={s}
                    style={[accountStyle.progressDot, s <= step && accountStyle.progressDotActive]}
                />
            ))}
        </View>
    );
}