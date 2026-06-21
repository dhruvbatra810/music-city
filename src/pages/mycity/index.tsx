import { useEffect, useRef } from "react"
import * as THREE from "three"
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { useStore } from "@/store";
import { CityFactory } from "@/factory/cityFactory";

export default function MyCity(){
    const ref = useRef<HTMLDivElement|null>(null);
    const structureData = useStore((s)=>s.data);
    useEffect(()=>{
        // Clear any existing canvas (React Strict Mode runs effect twice)
        if(ref.current) ref.current.innerHTML = '';

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera( 45, innerWidth / innerHeight, 1, 1000 );
        const renderer = new THREE.WebGLRenderer();
        const controls = new OrbitControls(camera,renderer.domElement)
        
        const factory = new CityFactory("normal");
        const Mesh: THREE.Mesh[] = factory.generateCity(structureData)
        Mesh.forEach((mesh)=>{
            scene.add(mesh);
        })

        // const geometry = new THREE.BoxGeometry(5,5,5);
        // const material = new THREE.MeshStandardMaterial({color:'red'});
        // const cube = new THREE.Mesh(geometry,material);
        
        // cube.position.y=2.5;
        // ground is now created inside the factory (createGround)

        const light = new THREE.AmbientLight(0xffffff, 0.5);
        const directional = new THREE.DirectionalLight(0xffffff, 1)
        directional.position.set(10, 20, 10)
        scene.add(light, directional)

        renderer.setSize(window.innerWidth, window.innerHeight)
        if(ref.current)
            ref.current.appendChild(renderer.domElement)
       
        camera.position.set( 0, 20, 100 );
      


        const animate = ()=>{
            requestAnimationFrame(animate)
            renderer.render(scene, camera);
            controls.update();
        }

        animate();

        return ()=>{
            renderer.dispose();
            ref.current?.removeChild(renderer.domElement)
        }
        
    },[structureData])
    console.log(structureData)
    return <div ref={ref}>mycity</div>
}