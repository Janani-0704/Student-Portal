
import bg1 from './assets/bg1.avif'
function Courses(){

    return(
        <div className="p-6 bg-black-100 space-y-10 min-h-screen">
            <h1 className="font-bold text-3xl text-black font-serif mb-10 text-center">Career Courses Overview</h1>

             {/* Data Science */}
            <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Data Science</h2>
            <div className="space-y-2">
                <p><span className="font-bold">📘 Introduction:</span> Data Science is the study of data using scientific methods, algorithms, and tools to extract insights.</p>
                <p><span className="font-bold">🎯 Focus:</span> Analyzing structured and unstructured data to support decision-making.</p>
                <p><span className="font-bold">📚 Learn:</span></p>
                <ul className="list-disc list-inside ml-4">
                    <li>Python, R, and SQL</li>
                    <li>Data visualization & statistics</li>
                    <li>Machine learning models</li>
                    <li>Pandas, NumPy, Matplotlib</li>
                </ul>
            <p><span className="font-bold">💼 Career Roles:</span> Data Scientist, Analyst, ML Engineer, Business Analyst</p>
            </div>
            </div>

            {/* CyberSecurity */}
            <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">CyberSecurity</h2>
            <div className="space-y-2">
                <p><span className="font-bold">📘 Introduction:</span> CyberSecurity protects computer systems and networks from digital threats.</p>
                <p><span className="font-bold">🎯 Focus:</span> Identifying vulnerabilities, securing networks, ethical hacking.</p>
                <p><span className="font-bold">📚 Learn:</span></p>
                <ul className="list-disc list-inside ml-4">
                    <li>Ethical hacking & penetration testing</li>
                    <li>Firewalls, VPNs, encryption</li>
                    <li>Wireshark, Kali Linux</li>
                    <li>Cyber law & forensics</li>
                </ul>
                <p><span className="font-bold">💼 Career Roles:</span> Security Analyst, Ethical Hacker, SOC Analyst, Security Engineer</p>
            </div>
            </div>

             {/* Full Stack Development */}
            <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Full Stack Development</h2>
            <div className="space-y-2">
            <p><span className="font-bold">📘 Introduction:</span> Full Stack Development covers both frontend and backend web application development.</p>
            <p><span className="font-bold">🎯 Focus:</span> Building complete and responsive web applications.</p>
            <p><span className="font-bold">📚 Learn:</span></p>
            <ul className="list-disc list-inside ml-4">
                <li>HTML, CSS, JavaScript, React</li>
                <li>Node.js, Express.js</li>
                <li>MongoDB, MySQL</li>
                <li>REST API & Deployment</li>
            </ul>
            <p><span className="font-bold">💼 Career Roles:</span> Full Stack Developer, Web Developer, Software Engineer</p>
            </div>
            </div>

            {/* Machine Learning / AI */}
            <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Machine Learning / AI</h2>
            <div className="space-y-2">
            <p><span className="font-bold">📘 Introduction:</span> ML/AI enables machines to make decisions and predictions from data.</p>
            <p><span className="font-bold">🎯 Focus:</span> Learning from data, automation, AI-powered systems.</p>
            <p><span className="font-bold">📚 Learn:</span></p>
            <ul className="list-disc list-inside ml-4">
                <li>Supervised & unsupervised learning</li>
                <li>Neural networks, NLP, computer vision</li>
                <li>TensorFlow, PyTorch</li>
                <li>Model training & evaluation</li>
            </ul>
            <p><span className="font-bold">💼 Career Roles:</span> AI Engineer, ML Developer, NLP Specialist, Research Scientist</p>
            </div>
            </div>

             {/* Cloud Computing */}
            <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Cloud Computing</h2>
            <div className="space-y-2">
            <p><span className="font-bold">📘 Introduction:</span> Cloud Computing delivers IT services over the internet like storage, networking, and servers.</p>
            <p><span className="font-bold">🎯 Focus:</span> Scalable application deployment and infrastructure management.</p>
            <p><span className="font-bold">📚 Learn:</span></p>
            <ul className="list-disc list-inside ml-4">
                <li>AWS, Azure, Google Cloud</li>
                <li>Docker, Kubernetes</li>
                <li>DevOps CI/CD pipelines</li>
                <li>Monitoring & scaling apps</li>
            </ul>
            <p><span className="font-bold">💼 Career Roles:</span> Cloud Engineer, DevOps Engineer, Solutions Architect, SRE</p>
            </div>
            </div>

            {/* Digital Marketing */}
            <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Digital Marketing</h2>
            <div className="space-y-2">
            <p><span className="font-bold">📘 Introduction:</span> Digital Marketing is about promoting products or services using digital channels.</p>
            <p><span className="font-bold">🎯 Focus:</span> Online branding, advertising, content strategy, and analytics.</p>
            <p><span className="font-bold">📚 Learn:</span></p>
            <ul className="list-disc list-inside ml-4">
                <li>SEO & SEM (Google Ads)</li>
                <li>Content & Email Marketing</li>
                <li>Google Analytics & Social Media Tools</li>
                <li>Brand positioning strategies</li>
            </ul>
            <p><span className="font-bold">💼 Career Roles:</span> SEO Specialist, Digital Marketer, Campaign Manager, Content Strategist</p>
            </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">UI/UX Design</h2>
            <div className="space-y-2">
            <p><span className="font-bold">📘 Introduction:</span> UI/UX Design focuses on designing user-friendly, visually appealing digital interfaces.</p>
            <p><span className="font-bold">🎯 Focus:</span> User research, wireframes, prototyping, and design systems.</p>
            <p><span className="font-bold">📚 Learn:</span></p>
            <ul className="list-disc list-inside ml-4">
                <li>Figma, Adobe XD, Sketch</li>
                <li>User Personas, Wireframes</li>
                <li>Prototyping & Usability Testing</li>
                <li>Design Systems & Accessibility</li>
            </ul>
            <p><span className="font-bold">💼 Career Roles:</span> UI Designer, UX Researcher, Product Designer, Interaction Designer</p>
            </div>
            </div>

            {/* Blockchain Development */}
            <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Blockchain Development</h2>
            <div className="space-y-2">
            <p><span className="font-bold">📘 Introduction:</span> Blockchain development is about building decentralized apps and smart contracts on blockchain networks.</p>
            <p><span className="font-bold">🎯 Focus:</span> Cryptocurrency, distributed ledgers, DeFi apps, and smart contracts.</p>
            <p><span className="font-bold">📚 Learn:</span></p>
            <ul className="list-disc list-inside ml-4">
                <li>Solidity & Ethereum</li>
                <li>Smart Contracts</li>
                <li>Web3.js, Metamask</li>
                <li>Blockchain Security</li>
            </ul>
            <p><span className="font-bold">💼 Career Roles:</span> Blockchain Developer, Smart Contract Auditor, Web3 Engineer, Crypto Analyst</p>
            </div>
            </div>

            {/* AR/VR Development */}
            <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">AR/VR Development</h2>
            <div className="space-y-2">
            <p><span className="font-bold">📘 Introduction:</span> AR/VR development focuses on creating immersive experiences using Augmented and Virtual Reality technologies.</p>
            <p><span className="font-bold">🎯 Focus:</span> Simulations, gaming environments, and interactive visual media.</p>
            <p><span className="font-bold">📚 Learn:</span></p>
            <ul className="list-disc list-inside ml-4">
                <li>Unity 3D, Unreal Engine</li>
                <li>C#, Blender, ARKit/ARCore</li>
                <li>3D Modeling & Animation</li>
                <li>XR Interaction Toolkit</li>
            </ul>
            <p><span className="font-bold">💼 Career Roles:</span> AR/VR Developer, Game Developer, XR Designer, 3D Artist</p>
            </div>
            </div>
        </div>        
    )
}

export default Courses