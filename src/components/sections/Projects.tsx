import { ExternalLink, Github } from "lucide-react";
import { motion } from "framer-motion";
import weatherImage from "@/assets/Auto_price.jpg";
import simonGameImage from "@/assets/Simon_Game.png";
import spotifyCloneImage from "@/assets/Spotify_Clone.png";
import smartRentImage from "@/assets/blood_donation.jpg";
import pythonImage from "@/assets/python.png";

const Projects = () => {
  const projects = [
     {
      title: "Blood Donation Prediction",
      description:
        "Often during major surgeries or accidents, blood is wasted or unavailable when needed urgently. By analyzing donor history, demographics, and donation patterns, the model predicts who is likely to donate, enabling proactive outreach. The goal is to minimize blood shortage, reduce wastage, and ensure that life-saving blood reaches patients in time.",
      image: smartRentImage,
      tags: ["Python", "Numpy", "Pandas","Seaborn", "Matplotlib","Pickle","ML algorithms", "EDA","Feature Engineering"],
      githubUrl: "https://github.com/kinjal0123/Blood-Donation-Prediction",
      liveUrl: "https://blood-donation-prediction-yuo1.onrender.com",
    },

    {
      title: "Python Tutor chatbot",
      description:
        "This project is a Python Tutor Chatbot designed to help beginners learn Python effectively. It provides real-world examples along with small pieces of code for better understanding, making learning interactive and easy.",
      image: pythonImage,
      tags: ["OpenAi", "LLM", "Huggingface"],
      githubUrl: "",
      liveUrl: "",
    },
    {
      title: "Auto Price Prediction",
      description:
        "This project predicts the selling price of cars based on features such as brand, model, year, mileage, engine size, and fuel type. Using machine learning algorithms, the model analyzes historical car data to provide accurate price estimates, helping buyers and sellers make informed decisions.",
      image: weatherImage,
      tags: ["Python", "Numpy", "Pandas","Seaborn", "Matplotlib","Pickle","ML algorithms", "EDA","Feature Engineering"],
      githubUrl: "https://github.com/kinjal0123/Auto-price-prediction",
      liveUrl: "https://auto-price-prediction.onrender.com/",
    },
    
  
  ];

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Featured Projects</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mt-4">
            Here are some of my recent works that showcase my skills and passion
            for building impactful web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Overlay Links */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-background/90 backdrop-blur-sm rounded-full text-foreground hover:text-primary hover:scale-110 transition-all duration-300"
                    aria-label="View Source Code"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-background/90 backdrop-blur-sm rounded-full text-foreground hover:text-primary hover:scale-110 transition-all duration-300"
                    aria-label="View Live Demo"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
