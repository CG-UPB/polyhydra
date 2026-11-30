#version 330 core

// v_normal is in VIEW space (pre_mesh_phong.vert/.tese use transpose(inverse(u_view * u_transform)))
// v_pos is in WORLD space
in vec3 v_normal;
flat in int v_visible;
in vec3 v_pos;

uniform vec3 u_light_pos;
uniform vec3 u_cam_pos;
uniform mat4 u_view;

// uniforms for bezier meshes
uniform bool u_is_bezier_mesh;
uniform bool u_two_sided_lighting;

layout (location = 0) out vec3 normal;

void main()
{
    if (v_visible == 0)
    {
        discard;
    }

    vec3 n = normalize(v_normal);

    if (u_two_sided_lighting)
    {
        vec3 pos_vs = (u_view * vec4(v_pos, 1.0)).xyz;
        if (dot(n, -pos_vs) < 0.0)
        {
            n = -n;
        }
    }

    normal = n;
}
