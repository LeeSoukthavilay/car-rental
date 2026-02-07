"use client";

import ROICalculator from "@/components/roi-calculator";
import { useTranslations } from "next-intl";

export default function ROIPage() {
    const t = useTranslations("Admin");

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">ROI Calculator</h1>
            </div>
            <ROICalculator />
        </div>
    );
}
