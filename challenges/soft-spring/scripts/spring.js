class Spring {
    constructor(k, restLength, pointA, pointB) { 
        this.k = k;
        this.restLength = restLength;
        this.a = pointA;
        this.b = pointB;
        this.color = "white";
    }

    update() {
        let force = new vec2(this.b.pos.x - this.a.pos.x, this.b.pos.y - this.a.pos.y); 
        let x = force.length() - this.restLength;  
        force = force.normalize();
        force = force.multiply(this.k * x);
        this.a.applyForce(force);
        force = force.multiply(-1);
        this.b.applyForce(force);
    }

    show(ctx) {
        ctx.beginPath();
        ctx.strokeStyle = this.color;
        ctx.moveTo(this.a.pos.x, this.a.pos.y);
        ctx.lineTo(this.b.pos.x, this.b.pos.y);
        ctx.stroke();
    }
};