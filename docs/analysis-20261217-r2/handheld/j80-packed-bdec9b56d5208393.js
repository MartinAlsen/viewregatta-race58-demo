// The offline pack contains the OBJ loader's exact attribute bytes and material groups.
// Read typed array views directly, avoiding OBJ text, face strings and temporary JS arrays.
export async function readPackedJ80(url, THREE, materials) {
  const response = await fetch(url);
  if (!response.ok) throw Error('J/80 mesh unavailable');
  const bytes = await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const headerSize = new DataView(bytes).getUint32(0, true);
  const header = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 4, headerSize)));
  const geometry = new THREE.BufferGeometry();
  let offset = (4 + headerSize + 3) & ~3;
  for (const [name, size] of [['position',3], ['normal',3], ['uv',2]]) {
    const array = new Float32Array(bytes, offset, header.vertices * size);
    geometry.setAttribute(name, new THREE.BufferAttribute(array, size));
    offset += array.byteLength;
  }
  if (offset !== bytes.byteLength) throw Error('Incomplete J/80 mesh');
  for (const {start,count,materialIndex} of header.groups) geometry.addGroup(start,count,materialIndex);
  const mesh = new THREE.Mesh(geometry, header.materials.map(name => {
    if (!Object.hasOwn(materials,name)) throw Error('Unknown J/80 source material');
    return materials[name];
  }));
  mesh.name = header.name;
  return new THREE.Group().add(mesh);
}
