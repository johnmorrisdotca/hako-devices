import assert from "node:assert/strict";
import { Box3, type BufferGeometry, Triangle, Vector3 } from "three";
import { test } from "vitest";
import { drink } from "../src/build/gadgets/drink-bottles.ts";
import type { Solid } from "../src/build/solid.ts";
import { DRINKS, SIZES } from "../src/drinks.ts";

function vertices(geometry: BufferGeometry) {
  const p = geometry.getAttribute("position");
  return Array.from({ length: p.count }, (_, i) => new Vector3().fromBufferAttribute(p,i));
}
const points = (piece: Solid) => vertices(piece.mesh).map(p => p.applyMatrix4(piece.at));
const radius = (p: Vector3) => Math.hypot(p.x,p.z);
const bounds = (piece: Solid) => new Box3().setFromPoints(points(piece));

function triangles(piece: Solid) {
  const vertices = points(piece);
  const index = piece.mesh.index;
  const count = index?.count ?? vertices.length;
  const at = (i: number) => vertices[index?.getX(i) ?? i];
  return Array.from({length: count/3},(_,i) => new Triangle(at(3*i),at(3*i+1),at(3*i+2)));
}

function touches(piece: Solid, p: Vector3) {
  const near = new Vector3();
  return triangles(piece).some(face => face.closestPointToPoint(p,near).distanceTo(p) < 0.001);
}

test("both can sizes have a centred, seated rivet, thick pull ring and closed score", () => {
  for (const key of DRINKS.slice(0,2)) for (const small of [false,true]) {
    const [body,score,tab,rivet] = drink(key,small).pieces as Solid[];
    const [,h] = SIZES[key];
    const lid = h-2;
    assert.ok(points(body).some(p => p.y === lid && radius(p) < 0.01));
    const pin = bounds(rivet);
    assert.equal(pin.min.y,lid);
    const center = pin.getCenter(new Vector3());
    const edge = points(tab).filter(p => Math.abs(Math.hypot(p.x-center.x,p.z-center.z)-2.6) < 0.001);
    assert.ok(edge.length >= 16);
    assert.ok(Math.abs(new Box3().setFromPoints(edge).getCenter(new Vector3()).z-center.z) < 0.001);
    assert.ok(bounds(tab).min.y >= lid-0.001 && bounds(tab).max.y < pin.max.y);
    assert.ok(bounds(tab).max.y-bounds(tab).min.y > 0.6);
    // Both flanges must reach the metal outside the hole, on opposite sides.
    for (const y of [bounds(tab).min.y,bounds(tab).max.y]) {
      const contact = points(rivet).filter(p => Math.abs(p.y-y)<0.001 && Math.hypot(p.x-center.x,p.z-center.z)>2.6);
      assert.ok(contact.filter(p => touches(tab,p)).length >= 8, `${key} at ${y}`);
    }
    assert.ok(touches(body,new Vector3(center.x,lid,center.z)));
    const outline = points(score);
    assert.ok(outline.every(p => p.y > lid && p.y < h && radius(p) < SIZES[key][0]/2-5));
    assert.ok(outline.some(p => p.z < -18) && outline.some(p => p.z > -6));
    const area = score.mesh.index;
    assert.ok(area && area.count === outline.length*3, "a ring of triangles around the scored panel");
  }
});

test("the metal feet stand on an annulus with the centre raised", () => {
  for (const key of DRINKS.slice(0,3)) for (const small of [false,true]) {
    const body = points(drink(key,small).pieces[0] as Solid);
    const foot = body.filter(p => p.y === 0);
    const r = SIZES[key][0]/2;
    assert.ok(foot.length > 20 && foot.every(p => radius(p) >= r-5.01 && radius(p) <= r-3.99));
    assert.ok(body.some(p => p.y === 5 && radius(p) < 0.01));
    assert.ok(body.every(p => p.y >= 0));
  }
});

test("all three closures have a hollow band, four bridges, grips and a sealed crown", () => {
  for (const key of DRINKS.slice(2)) for (const small of [false,true]) {
    const plastic = key.startsWith("drink-pet");
    const pieces = drink(key,small).pieces as Solid[];
    const [crown,band,...details] = pieces.slice(plastic ? 2 : 1);
    const [,h] = SIZES[key];
    const neck = plastic ? 14 : 17;
    const ring = points(band);
    assert.ok(ring.every(p => radius(p) > neck && radius(p) < neck+2.01));
    assert.equal(bounds(band).max.y,h-19);
    assert.equal(bounds(crown).min.y,h-18);
    // A cap can be centred and still have a solid floor through the neck.
    // Check the triangles themselves, including the interior of a possible disc.
    const underside = triangles(crown).filter(face => [face.a,face.b,face.c].some(p=>p.y<=h-17.9));
    assert.ok(underside.length > 0);
    for (const face of underside) {
      const nearest = face.closestPointToPoint(new Vector3(0,h-18,0),new Vector3());
      assert.ok(radius(nearest) > neck,key);
    }
    const mouth = new Vector3(0,h-17,neck);
    assert.ok(touches(pieces[0],mouth));
    const skirt = triangles(crown).filter(face => [face.a,face.b,face.c].some(p => p.y<h-17));
    assert.ok(skirt.some(face => {
      const span = new Box3().setFromPoints([face.a,face.b,face.c]);
      return span.containsPoint(mouth) && face.closestPointToPoint(mouth,new Vector3()).distanceTo(mouth)<0.2;
    }),key);
    assert.ok(points(crown).some(p => radius(p) < 0.01 && p.y > h-1));
    assert.equal(details.filter(p => bounds(p).min.y === h-19 && bounds(p).max.y === h-18).length,4);
    assert.ok(details.filter(p => bounds(p).max.y > h-5 && p.mat === crown.mat).length >= 4);
    if (plastic) {
      const thread = points(pieces[pieces.length-1]);
      assert.ok(thread.every(p => radius(p) < neck+1 && p.y < h-18));
      assert.ok(thread.some(p => radius(p) < neck));
    }
  }
});

test("the PET liquid follows all five feet and clears the shell through the shoulder", () => {
  for (const key of DRINKS.slice(3)) for (const small of [false,true]) {
    const [shell,liquid] = drink(key,small).pieces as Solid[];
    const outer = points(shell);
    const inner = points(liquid);
    const feet = outer.filter(p => p.y === 0);
    assert.equal(new Set(feet.map(p => Math.atan2(p.x,p.z))).size,5);
    assert.ok(outer.some(p => radius(p) < 0.01 && p.y === 8));
    assert.ok(inner.some(p => radius(p) < 0.01 && p.y > 9));
    assert.ok(Math.abs(Math.min(...inner.map(p => p.y))-1.2) < 0.001);
    // The first five rings of both skins have the same angular samples.
    for (const p of inner.filter(p => p.y < 10)) {
      const match = outer.find(q => Math.abs(p.y-q.y-1.2) < 0.001 &&
        Math.abs(radius(p)-Math.max(0.001,radius(q)-1.2)) < 0.001 && p.dot(q)-p.y*q.y >= radius(p)*radius(q)-0.001);
      assert.ok(match,key);
    }
    const [diameter,h] = SIZES[key];
    const tall = key === "drink-pet-500";
    const shoulder = h-(tall ? 59 : 51);
    const r = diameter/2;
    for (const p of inner.filter(p => p.y >= shoulder)) {
      const wall = p.y <= shoulder+11 ? r-3*(p.y-shoulder)/11
        : r-3-(r-17)*(p.y-shoulder-11)/(h-31-shoulder-11);
      assert.ok(wall-radius(p) > 1.19,key);
    }
    assert.ok(bounds(liquid).max.y < h-31);
    let volume = 0;
    for (let i=0; i<inner.length; i+=3) volume += inner[i].dot(inner[i+1].clone().cross(inner[i+2]))/6000;
    assert.ok(Math.abs(volume-(tall ? 500 : 280)) < 1, String(volume));
  }
});

test("the short label sits on the straight body between the ribs and contains all the ink", () => {
  for (const small of [true,false]) {
    const bottle = drink("drink-pet-280",small);
    assert.ok(bottle.sticker);
    const [paper,...art] = bottle.sticker.art;
    const box = bounds(paper);
    const shell = points(bottle.pieces[0] as Solid);
    const r = SIZES["drink-pet-280"][0]/2;
    const ribs = new Set(shell.filter(p => radius(p) > r+0.3).map(p => p.y));
    assert.equal(ribs.size,3);
    assert.ok([...ribs].every(y => y+2 < box.min.y-2 || y-2 > box.max.y));
    assert.ok(box.max.y < 97);
    assert.ok(points(paper).every(p => Math.abs(radius(p)-r-0.08) < 0.001));
    const seam = art[art.length-1];
    assert.ok(points(seam).some(p => radius(p) < r));
    assert.ok(points(seam).some(p => radius(p) > r+0.08));
    for (const stroke of art.filter(p => p.pen)) {
      assert.ok(points(stroke).every(p => p.y > box.min.y && p.y < box.max.y));
    }
  }
});
