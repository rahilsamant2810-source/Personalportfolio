import { createServerSupabaseClient } from "./supabase";
import { 
  Profile, 
  Achievement, 
  Certification, 
  Project, 
  Skill, 
  AviationInterest,
  CadModel 
} from "./types";

export async function getProfile(): Promise<Profile | null> {
  const supabase = createServerSupabaseClient();
  
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", "main")
    .single();

  if (error) {
    console.error("Error fetching profile:", error);
    return getDefaultProfile();
  }

  return data;
}

export async function getAchievements(): Promise<Achievement[]> {
  const supabase = createServerSupabaseClient();
  
  const { data, error } = await supabase
    .from("achievements")
    .select("*")
    .eq("is_published", true)
    .order("order", { ascending: true });

  if (error) {
    console.error("Error fetching achievements:", error);
    return getDefaultAchievements();
  }

  return data || [];
}

export async function getCertifications(): Promise<Certification[]> {
  const supabase = createServerSupabaseClient();
  
  const { data, error } = await supabase
    .from("certifications")
    .select("*")
    .eq("is_published", true)
    .order("order", { ascending: true });

  if (error) {
    console.error("Error fetching certifications:", error);
    return getDefaultCertifications();
  }

  return data || [];
}

export async function getProjects(): Promise<Project[]> {
  const supabase = createServerSupabaseClient();
  
  const { data, error } = await supabase
    .from("projects")
    .select(`
      *,
      cad_models (
        id,
        project_id,
        name,
        description,
        file_url,
        file_type,
        thumbnail_url,
        category,
        dimensions,
        is_published,
        order,
        created_at,
        updated_at
      )
    `)
    .eq("is_published", true)
    .order("order", { ascending: true });

  if (error) {
    console.error("Error fetching projects:", error);
    return getDefaultProjects();
  }

  return data || [];
}

export async function getSkills(): Promise<Skill[]> {
  const supabase = createServerSupabaseClient();
  
  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .eq("is_published", true)
    .order("order", { ascending: true });

  if (error) {
    console.error("Error fetching skills:", error);
    return getDefaultSkills();
  }

  return data || [];
}

export async function getAviationInterests(): Promise<AviationInterest[]> {
  const supabase = createServerSupabaseClient();
  
  const { data, error } = await supabase
    .from("aviation_interests")
    .select("*")
    .eq("is_published", true)
    .order("order", { ascending: true });

  if (error) {
    console.error("Error fetching aviation interests:", error);
    return getDefaultAviationInterests();
  }

  return data || [];
}

export async function getCadModels(): Promise<CadModel[]> {
  const supabase = createServerSupabaseClient();
  
  const { data, error } = await supabase
    .from("cad_models")
    .select("*")
    .eq("is_published", true)
    .order("order", { ascending: true });

  if (error) {
    console.error("Error fetching CAD models:", error);
    return [];
  }

  return data || [];
}

export async function getCadCategories(): Promise<string[]> {
  const models = await getCadModels();
  const categories = [...new Set(models.map(m => m.category))];
  return categories.sort();
}

function getDefaultProfile(): Profile {
  return {
    id: "main",
    name: "Rahil Samant",
    title: "Mechanical Engineering Student | Aspiring Aeronautical Engineer",
    tagline: "Engineering My Way Into The Skies",
    bio: "I'm a Mechanical Engineering student at PCCOE, Pune with a deep passion for aerospace engineering. My journey combines academic excellence with hands-on experience in UAV design, embedded systems, and CAD modeling. I'm driven by the dream of contributing to next-generation aircraft and propulsion systems.",
    email: "rahil.samant@example.com",
    linkedin: "https://linkedin.com/in/rahil-samant",
    github: "https://github.com/rahil-samant",
    location: "Pune, Maharashtra, India",
    education: "PCCOE, Pune - Mechanical Engineering",
    field: "Aerospace Engineering",
    updated_at: new Date().toISOString(),
  };
}

function getDefaultAchievements(): Achievement[] {
  return [
    {
      id: "1",
      title: "AICPE Professional AutoCAD Certification",
      description: "Certified professional in AutoCAD for 2D drafting and 3D modeling with comprehensive knowledge of design principles and engineering standards.",
      organization: "AICPE",
      date: "2024-01-15",
      icon: "award",
      category: "certification",
      is_published: true,
      order: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "2",
      title: "NCC Cadet - Senior Division",
      description: "Completed 3 years of National Cadet Corps training with 'B' Certificate. Developed leadership, discipline, and teamwork skills through various camps and social service activities.",
      organization: "NCC India",
      date: "2023-06-30",
      icon: "users",
      category: "leadership",
      is_published: true,
      order: 2,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "3",
      title: "University Rank Holder",
      description: "Secured top 5% rank in Mechanical Engineering program at PCCOE with consistent academic performance across all semesters.",
      organization: "PCCOE, Pune",
      date: "2024-05-01",
      icon: "graduation",
      category: "academic",
      is_published: true,
      order: 3,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];
}

function getDefaultCertifications(): Certification[] {
  return [
    {
      id: "1",
      title: "AICPE Professional AutoCAD Certification",
      issuer: "AICPE (All India Council for Professional Education)",
      date: "2024-01-15",
      expiry_date: "2027-01-15",
      credential_id: "AICPE-ACAD-2024-001234",
      verification_url: "https://verify.aicpe.org/credential/AICPE-ACAD-2024-001234",
      description: "Comprehensive certification covering 2D drafting, 3D modeling, isometric drawings, and engineering design standards using AutoCAD.",
      skills: ["AutoCAD 2D", "AutoCAD 3D", "Engineering Drawing", "Isometric Projection", "Design Standards"],
      is_published: true,
      order: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "2",
      title: "NCC 'B' Certificate",
      issuer: "National Cadet Corps, Ministry of Defence",
      date: "2023-06-30",
      description: "Awarded after completing 3 years of NCC training including leadership camps, weapon training, map reading, and social service.",
      skills: ["Leadership", "Discipline", "Teamwork", "Map Reading", "First Aid"],
      is_published: true,
      order: 2,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];
}

function getDefaultProjects(): Project[] {
  return [
    {
      id: "1",
      title: "Agricultural UAV - Crop Monitoring Drone",
      description: "Designed and built a fixed-wing UAV for precision agriculture with multispectral imaging capability for crop health monitoring.",
      long_description: "A complete fixed-wing UAV system designed for agricultural applications. Features include autonomous waypoint navigation, multispectral camera integration for NDVI analysis, 60-minute flight endurance, and real-time telemetry. Built using carbon fiber composites for optimal strength-to-weight ratio.",
      category: "uav",
      technologies: ["Arduino", "ESP32", "Carbon Fiber", "Multispectral Camera", "Pixhawk", "Mission Planner", "AutoCAD", "CFD Analysis"],
      images: ["/projects/uav-main.jpg", "/projects/uav-wing.jpg", "/projects/uav-electronics.jpg"],
      video_url: "https://youtube.com/watch?v=example",
      github_url: "https://github.com/rahil-samant/agri-uav",
      live_url: "",
      cad_models: [
        {
          id: "cad-1",
          project_id: "1",
          name: "UAV Fuselage",
          description: "Main fuselage structure with equipment bays",
          file_url: "/models/uav-fuselage.glb",
          file_type: "glb",
          thumbnail_url: "/models/thumbs/uav-fuselage.jpg",
          category: "aircraft",
          dimensions: { x: 800, y: 150, z: 120 },
          is_published: true,
          order: 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: "cad-2",
          project_id: "1",
          name: "Wing Structure",
          description: "Main wing with spar and rib structure",
          file_url: "/models/uav-wing.glb",
          file_type: "glb",
          thumbnail_url: "/models/thumbs/uav-wing.jpg",
          category: "aircraft",
          dimensions: { x: 2000, y: 300, z: 50 },
          is_published: true,
          order: 2,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ],
      status: "completed",
      featured: true,
      start_date: "2023-08-01",
      end_date: "2024-02-15",
      is_published: true,
      order: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "2",
      title: "ESP32-Based Flight Controller",
      description: "Custom flight controller for multirotor UAVs using ESP32 with integrated IMU, barometer, and GPS for autonomous flight.",
      long_description: "A compact flight controller board designed around ESP32-S3 with MPU6050 IMU, BMP388 barometer, and UBLOX GPS. Features 8 PWM outputs, I2C/SPI expansion, USB-C programming, and Betaflight compatibility. PCB designed in KiCad with 4-layer stackup.",
      category: "embedded",
      technologies: ["ESP32-S3", "MPU6050", "BMP388", "UBLOX GPS", "KiCad", "Betaflight", "C++", "FreeRTOS"],
      images: ["/projects/fc-board.jpg", "/projects/fc-schematic.jpg"],
      github_url: "https://github.com/rahil-samant/esp32-flight-controller",
      cad_models: [
        {
          id: "cad-3",
          project_id: "2",
          name: "Flight Controller PCB",
          description: "4-layer PCB design for ESP32 flight controller",
          file_url: "/models/fc-pcb.step",
          file_type: "stl",
          thumbnail_url: "/models/thumbs/fc-pcb.jpg",
          category: "mechanical",
          dimensions: { x: 50, y: 50, z: 10 },
          is_published: true,
          order: 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ],
      status: "completed",
      featured: true,
      start_date: "2023-11-01",
      end_date: "2024-03-20",
      is_published: true,
      order: 2,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "3",
      title: "Jet Engine Compressor Blade Design",
      description: "3D CAD design and CFD analysis of axial compressor blade for turbojet engine using ANSYS Fluent.",
      long_description: "Designed a high-pressure compressor blade for a small turbojet engine. Performed aerodynamic analysis including pressure ratio, efficiency, and stall margin calculations. Optimized blade profile using CFD simulations in ANSYS Fluent with k-omega SST turbulence model.",
      category: "mechanical",
      technologies: ["AutoCAD", "SolidWorks", "ANSYS Fluent", "CFD", "Thermodynamics", "Turbomachinery"],
      images: ["/projects/compressor-blade.jpg", "/projects/cfd-results.jpg"],
      cad_models: [
        {
          id: "cad-4",
          project_id: "3",
          name: "Compressor Blade",
          description: "Optimized axial compressor blade geometry",
          file_url: "/models/compressor-blade.glb",
          file_type: "glb",
          thumbnail_url: "/models/thumbs/compressor-blade.jpg",
          category: "engine",
          dimensions: { x: 80, y: 120, z: 15 },
          is_published: true,
          order: 1,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        {
          id: "cad-5",
          project_id: "3",
          name: "Compressor Stage",
          description: "Complete compressor stage with rotor and stator",
          file_url: "/models/compressor-stage.glb",
          file_type: "glb",
          thumbnail_url: "/models/thumbs/compressor-stage.jpg",
          category: "engine",
          dimensions: { x: 200, y: 200, z: 150 },
          is_published: true,
          order: 2,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ],
      status: "completed",
      featured: false,
      start_date: "2024-01-15",
      end_date: "2024-04-30",
      is_published: true,
      order: 3,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];
}

function getDefaultSkills(): Skill[] {
  return [
    { id: "1", name: "AutoCAD", category: "cad", proficiency: 90, icon: "box", description: "2D drafting, 3D modeling, isometric drawings, engineering standards", is_published: true, order: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "2", name: "SolidWorks", category: "cad", proficiency: 85, icon: "box", description: "Parametric 3D modeling, assemblies, drawings, simulation", is_published: true, order: 2, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "3", name: "ANSYS Fluent", category: "cad", proficiency: 75, icon: "cpu", description: "CFD simulation, meshing, turbulence modeling, post-processing", is_published: true, order: 3, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "4", name: "CATIA V5", category: "cad", proficiency: 70, icon: "box", description: "Surface modeling, generative shape design, aerospace workbenches", is_published: true, order: 4, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "5", name: "Thermodynamics", category: "mechanical", proficiency: 88, icon: "wrench", description: "Gas cycles, heat transfer, combustion, propulsion theory", is_published: true, order: 5, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "6", name: "Fluid Mechanics", category: "mechanical", proficiency: 85, icon: "wind", description: "Compressible/incompressible flow, boundary layers, aerodynamics", is_published: true, order: 6, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "7", name: "Strength of Materials", category: "mechanical", proficiency: 88, icon: "wrench", description: "Stress analysis, FEA, fatigue, composite materials", is_published: true, order: 7, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "8", name: "Turbomachinery", category: "mechanical", proficiency: 80, icon: "zap", description: "Compressors, turbines, blade design, performance analysis", is_published: true, order: 8, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "9", name: "Arduino/ESP32", category: "embedded", proficiency: 90, icon: "cpu", description: "Microcontroller programming, sensor integration, RTOS", is_published: true, order: 9, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "10", name: "PCB Design (KiCad)", category: "embedded", proficiency: 85, icon: "cpu", description: "Schematic capture, PCB layout, 4-layer design, DFM", is_published: true, order: 10, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "11", name: "C/C++", category: "programming", proficiency: 88, icon: "code", description: "Embedded systems, real-time programming, data structures", is_published: true, order: 11, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "12", name: "Python", category: "programming", proficiency: 82, icon: "code", description: "Data analysis, automation, CFD post-processing, ML basics", is_published: true, order: 12, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "13", name: "MATLAB", category: "programming", proficiency: 78, icon: "code", description: "Control systems, signal processing, Simulink modeling", is_published: true, order: 13, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "14", name: "Technical Writing", category: "soft", proficiency: 85, icon: "users", description: "Documentation, reports, research papers, presentations", is_published: true, order: 14, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
    { id: "15", name: "Project Management", category: "soft", proficiency: 80, icon: "users", description: "Agile, timeline planning, team coordination, risk management", is_published: true, order: 15, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  ];
}

function getDefaultAviationInterests(): AviationInterest[] {
  return [
    {
      id: "1",
      title: "Boeing 787 Dreamliner",
      description: "Advanced composite airframe, efficient GEnx/Trent 1000 engines, and innovative systems architecture making it a benchmark in commercial aviation.",
      category: "aircraft",
      tags: ["Composite Materials", "Bleedless Systems", "Raked Wingtips", "Fuel Efficiency"],
      external_url: "https://www.boeing.com/commercial/787/",
      is_published: true,
      order: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "2",
      title: "Rolls-Royce Trent XWB",
      description: "World's most efficient large aero engine powering the Airbus A350, featuring advanced materials and aerodynamic design.",
      category: "propulsion",
      tags: ["High Bypass Ratio", "Advanced Materials", "3D Aerodynamics", "Health Monitoring"],
      external_url: "https://www.rolls-royce.com/products-and-services/civil-aerospace/trent-xwb.aspx",
      is_published: true,
      order: 2,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "3",
      title: "Transonic Aerodynamics",
      description: "Study of airflow at transonic speeds (Mach 0.8-1.2) including shock wave formation, wave drag, and supercritical airfoil design.",
      category: "aerodynamics",
      tags: ["Shock Waves", "Supercritical Airfoils", "Area Rule", "CFD Validation"],
      is_published: true,
      order: 3,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "4",
      title: "Autonomous UAV Systems",
      description: "Integration of computer vision, sensor fusion, and path planning for fully autonomous drone operations in complex environments.",
      category: "drones",
      tags: ["Computer Vision", "SLAM", "Obstacle Avoidance", "Swarm Intelligence"],
      is_published: true,
      order: 4,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "5",
      title: "NASA Space Launch System (SLS)",
      description: "Most powerful rocket ever built, enabling deep space exploration with Artemis missions to the Moon and beyond.",
      category: "space",
      tags: ["Heavy Lift", "RS-25 Engines", "Solid Rocket Boosters", "Artemis Program"],
      external_url: "https://www.nasa.gov/sls/",
      is_published: true,
      order: 5,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "6",
      title: "Airbus A350 XWB",
      description: "Next-generation widebody with carbon fiber fuselage, advanced aerodynamics, and Rolls-Royce Trent XWB engines.",
      category: "aircraft",
      tags: ["Carbon Fiber Fuselage", "Adaptive Wings", "New Engine Option", "Passenger Comfort"],
      external_url: "https://www.airbus.com/en/aircraft/a350",
      is_published: true,
      order: 6,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];
}