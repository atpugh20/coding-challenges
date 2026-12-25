class vec2 {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    copy() {
        return new vec2(this.x, this.y);
    }

    // Operations

    add(vec) {
        return new vec2(this.x + vec.x, this.y + vec.y);
    }

    subtract(vec) {
        return new vec2(this.x - vec.x, this.y - vec.y);
    }

    multiply(scalar) {
        return new vec2(this.x * scalar, this.y * scalar);
    }

    divide(scalar) {
        return new vec2(this.x / scalar, this.y / scalar);
    }

    dot(vec) {
        // Dot Product
        return this.x * vec.x + this.y * vec.y;
    }

    normalize() {
        return this.divide(this.length());
    }

    distanceBetween(vec) {
        const xDelta = this.x - vec.x;
        const yDelta = this.y - vec.y;

        return Math.sqrt(xDelta * xDelta + yDelta * yDelta);
    }

    vectorBetween(vec) {
        return vec.subtract(this);
    }

    moveToward(vec) {
        return vectorBetween(this, vec).normalize();
    }
}

function distanceBetween(v1, v2) {
    const xDelta = v1.x - v2.x;
    const yDelta = v1.y - v2.y;
    return Math.sqrt(xDelta * xDelta + yDelta * yDelta);
}

function vectorBetween(v1, v2) {
    return v2.subtract(v1);
}
