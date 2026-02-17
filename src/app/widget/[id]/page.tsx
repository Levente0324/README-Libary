"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, RotateCcw, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWidgetById } from "@/lib/widgets/registry";
import { useWidgetStore } from "@/lib/store";
import { useDebounce } from "@/hooks/useDebounce";
import { decodeConfig, buildShareUrl } from "@/lib/configSerializer";
import { ControlPanel } from "@/components/customizer/control-panel";
import { PreviewPanel } from "@/components/customizer/preview-panel";
import { CopyButtons } from "@/components/customizer/copy-buttons";
import toast from "react-hot-toast";

export default function WidgetCustomizerPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const widgetId = params.id as string;
  const widget = getWidgetById(widgetId);

  const { values, setFieldValue, resetWidget, getValues } = useWidgetStore();
  const [configLoaded, setConfigLoaded] = useState(false);

  // Load shared config from URL on mount
  useEffect(() => {
    if (configLoaded || !widget) return;
    const configParam = searchParams.get("config");
    if (configParam) {
      const decoded = decodeConfig(configParam);
      if (decoded) {
        Object.entries(decoded).forEach(([key, value]) => {
          setFieldValue(widgetId, key, value);
        });
        toast.success("Loaded shared configuration!");
      }
    }
    setConfigLoaded(true);
  }, [configLoaded, widget, searchParams, widgetId, setFieldValue]);

  // Merge defaults with current store values
  const currentValues = useMemo(() => {
    if (!widget) return {};
    const defaults: Record<string, string | number | boolean> = {};
    widget.fields.forEach((f) => {
      defaults[f.key] = f.defaultValue;
    });
    return { ...defaults, ...getValues(widgetId) };
  }, [widget, widgetId, getValues, values]);

  // Debounce text field values for preview (500ms)
  const debouncedValues = useDebounce(currentValues, 500);

  const markdown = useMemo(() => {
    if (!widget) return "";
    return widget.generateMarkdown(currentValues);
  }, [widget, currentValues]);

  // Preview URL uses debounced values to avoid excessive API calls
  const previewUrl = useMemo(() => {
    if (!widget?.previewUrl) return undefined;
    return widget.previewUrl(debouncedValues);
  }, [widget, debouncedValues]);

  const handleChange = useCallback(
    (key: string, value: string | number | boolean) => {
      setFieldValue(widgetId, key, value);
    },
    [widgetId, setFieldValue],
  );

  const handleShareLink = useCallback(() => {
    if (!widget) return;
    const url = buildShareUrl(widgetId, currentValues);
    navigator.clipboard.writeText(url).then(() => {
      toast.success("Share link copied to clipboard!");
    });
  }, [widget, widgetId, currentValues]);

  const handleCopyMadeWith = useCallback(() => {
    const badge = `[![Made with ReadMe Widgets](https://img.shields.io/badge/Made%20with-ReadMe%20Widgets-8B5CF6?style=for-the-badge&logo=github&logoColor=white)](https://github.com)`;
    navigator.clipboard.writeText(badge).then(() => {
      toast.success("'Made with' badge copied!");
    });
  }, []);

  if (!widget) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="glass rounded-2xl p-12 text-center max-w-md">
          <p className="text-4xl mb-4">🔍</p>
          <h2 className="text-xl font-semibold text-white mb-2">
            Widget Not Found
          </h2>
          <p className="text-app-muted mb-6">
            The widget you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link href="/library">
            <Button className="bg-app-primary text-white rounded-xl">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Library
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/library"
            className="inline-flex items-center gap-2 text-app-muted hover:text-white transition-colors text-sm mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Library
          </Link>
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
                <span className="text-3xl">{widget.icon}</span>
                {widget.name}
              </h1>
              <p className="text-app-muted mt-1">{widget.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleShareLink}
                className="text-app-muted hover:text-white"
              >
                <Share2 className="w-4 h-4 mr-1" />
                Share
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => resetWidget(widgetId)}
                className="text-app-muted hover:text-white"
              >
                <RotateCcw className="w-4 h-4 mr-1" />
                Reset
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Controls */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-app-primary" />
                Customize
              </h3>
              <ControlPanel
                fields={widget.fields}
                values={currentValues}
                onChange={handleChange}
              />
            </div>

            {/* Copy buttons */}
            <div className="mt-6">
              <CopyButtons markdown={markdown} />
            </div>

            {/* Made with badge */}
            <motion.button
              onClick={handleCopyMadeWith}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-4 w-full glass rounded-xl p-3 text-center group cursor-pointer border border-transparent hover:border-app-primary/30 transition-all"
            >
              <p className="text-xs text-app-muted group-hover:text-white transition-colors">
                🏷️ Copy &quot;Made with ReadMe Widgets&quot; badge
              </p>
            </motion.button>
          </motion.div>

          {/* Right: Preview */}
          <div>
            <PreviewPanel
              markdown={markdown}
              previewUrl={previewUrl}
              widgetName={widget.name}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
