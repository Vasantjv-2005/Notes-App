import { useEffect, useRef, useState } from 'react';
import { Canvas as FabricCanvas, Circle, Rect, Triangle, Line } from 'fabric';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Circle as CircleIcon, Square, Triangle as TriangleIcon, Minus, Trash2, Download } from 'lucide-react';
import { toast } from 'sonner';

interface DrawingCanvasProps {
  open: boolean;
  onClose: () => void;
  onSave: (imageData: string) => void;
}

const COLORS = ['#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#FFA500'];

export const DrawingCanvas = ({ open, onClose, onSave }: DrawingCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [activeColor, setActiveColor] = useState('#000000');

  useEffect(() => {
    if (!canvasRef.current || !open) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: '#ffffff',
    });

    canvas.renderAll();
    setFabricCanvas(canvas);
    toast.success('Drawing canvas ready!');

    return () => {
      canvas.dispose();
      setFabricCanvas(null);
    };
  }, [open]);

  const addCircle = () => {
    if (!fabricCanvas) return;
    const circle = new Circle({
      left: 100,
      top: 100,
      fill: activeColor,
      radius: 50,
    });
    fabricCanvas.add(circle);
  };

  const addRectangle = () => {
    if (!fabricCanvas) return;
    const rect = new Rect({
      left: 100,
      top: 100,
      fill: activeColor,
      width: 100,
      height: 100,
    });
    fabricCanvas.add(rect);
  };

  const addTriangle = () => {
    if (!fabricCanvas) return;
    const triangle = new Triangle({
      left: 100,
      top: 100,
      fill: activeColor,
      width: 100,
      height: 100,
    });
    fabricCanvas.add(triangle);
  };

  const addLine = () => {
    if (!fabricCanvas) return;
    const line = new Line([50, 100, 200, 100], {
      stroke: activeColor,
      strokeWidth: 3,
    });
    fabricCanvas.add(line);
  };

  const clearCanvas = () => {
    if (!fabricCanvas) return;
    // Remove all objects from canvas
    fabricCanvas.getObjects().forEach((obj) => {
      fabricCanvas.remove(obj);
    });
    fabricCanvas.backgroundColor = '#ffffff';
    fabricCanvas.renderAll();
    toast.success('Canvas cleared!');
  };

  const handleSave = () => {
    if (!fabricCanvas) return;
    const dataURL = fabricCanvas.toDataURL({ 
      format: 'png', 
      quality: 1,
      multiplier: 1
    });
    onSave(dataURL);
    toast.success('Drawing added to note!');
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">Create Drawing</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 items-center p-3 bg-muted/30 rounded-xl">
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addCircle}
                className="rounded-lg"
              >
                <CircleIcon className="h-4 w-4 mr-2" />
                Circle
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addRectangle}
                className="rounded-lg"
              >
                <Square className="h-4 w-4 mr-2" />
                Rectangle
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addTriangle}
                className="rounded-lg"
              >
                <TriangleIcon className="h-4 w-4 mr-2" />
                Triangle
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addLine}
                className="rounded-lg"
              >
                <Minus className="h-4 w-4 mr-2" />
                Line
              </Button>
            </div>

            <div className="flex gap-2 ml-auto">
              {COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`w-8 h-8 rounded-lg border-2 transition-all ${
                    activeColor === color ? 'border-primary scale-110' : 'border-border'
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setActiveColor(color)}
                />
              ))}
            </div>

            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={clearCanvas}
              className="rounded-lg"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>

          <div className="border-2 border-border rounded-xl overflow-hidden bg-white">
            <canvas ref={canvasRef} />
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onClose} className="rounded-xl">
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              className="bg-gradient-warm hover:opacity-90 rounded-xl"
            >
              <Download className="h-4 w-4 mr-2" />
              Add to Note
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
