uniform sampler2D pointTexture;
varying float vOpacity;

void main() {
    vec4 tex = texture2D(pointTexture, gl_PointCoord);
    if (tex.a < 0.1) discard;
    gl_FragColor = tex * vec4(1.0, 1.0, 1.0, vOpacity);
}