class GraphEditor
{
   constructor(canvas, graph)
   {
     this.canvas = canvas;
     this.graph = graph;
     this.ctx = canvas.getContext("2d");

     this.selected = null;
     this.hovered = null;
     this.dragging = false;

     this.#addEventListener();
   }

   #addEventListener()
   {
      this.canvas.addEventListener("mousedown", (event) => {
         if(event.button == 0)
         {
            if(this.hovered)
            {
               if(this.selected)
               {
                  this.graph.tryAddSegment(new Segment(this.selected, this.hovered));
               }
               this.selected = this.hovered;
               this.dragging = true;
               return;
            }

            const mousePoint = new Point(event.offsetX, event.offsetY);
            if(this.graph.tryAddPoint(mousePoint))
            {
               if(this.selected)
               {
                  this.graph.tryAddSegment(new Segment(this.selected, mousePoint));
               }
               this.selected = mousePoint;
            }
         }
         else if (event.button ==  1)
         {
            this.selected = null;
            if(this.hovered)
            {
               this.graph.removePoint(this.hovered);
               this.selected = null;
               this.hovered = null;
            }
         }
      });


      this.canvas.addEventListener("mousemove", (event) => {
            this.hovered = this.graph.getNearestPoint(event.offsetX, event.offsetY);
            if(this.dragging)
            {
               this.selected.x = event.offsetX;
               this.selected.y = event.offsetY;
            }
      });

      this.canvas.addEventListener("mouseup", (event) => {
            this.dragging = false;
      });
   }

   display()
   {
      this.graph.draw(this.ctx);
      if(this.hovered)
      {
         this.hovered.draw(this.ctx, {fill: true});
      }

      if(this.selected)
      {
         this.selected.draw(this.ctx, {outline: true});
      }
   }
}

