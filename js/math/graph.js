class Graph
{
    constructor(points = [], segments = [])
    {
        this.points = points;
        this.segments = segments;
        this.selected = null;
    }

    draw(ctx)
    {   
        for (const point of this.points)
        {
            point.draw(ctx);
        }
        
        for (const segment of this.segments)
        {
            segment.draw(ctx);
        }

        if(this.selected !== null)
        {
            this.selected.drawSelected(ctx)
        }
    }

    addPoint(point)
    {
        this.points.push(point);
    }

    containsPoint(point)
    {
        return this.points.find((p) => p.equals(point));
    }

    tryAddPoint(point)
    {
        if(!this.containsPoint(point))
        {
            this.addPoint(point);
            return true;
        }
        return false;
    }

    addSegment(segment)
    {
        this.segments.push(segment);
    }

    tryAddSegment(segment)
    {
        if(segment.p1.equals(segment.p2) || this.segments.find((s) => s.includes(segment.p1) && s.includes(segment.p2)))
        {
            return false;
        }
        this.addSegment(segment);
        return true;
    }

    removePoint(index)
    {
        if(graph.points.length != 0)
        {
            graph.points.splice(index,1);
        }
    }

    tryRemovePoint(index)
    {
        this.segments = this.segments.filter((s) => !s.includes(this.points[index]));
        this.removePoint(index);
    }

    getNearestPoint(x, y, dist = 10)
    {
        let p_ = null;
        let minDist = dist;
        this.points.forEach((p) => {
            const dist_ = Math.sqrt((x-p.x)*(x-p.x) + (y-p.y)*(y-p.y))
            p_ = dist_ <= minDist ? p : p_;
        })

        return p_;
    }

}