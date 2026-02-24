import SideNav from "./dashboard/_components/SideNav";
import Header from "./dashboard/_components/Header";

export default function Home() {
  return (
    <div className="flex ">
      <SideNav />
      <div className="flex-1">
        <Header />
        <main className="p-6">
          <section className="mb-6">
          <h1 
  className="text-5xl font-bold font-sans mb-4 text-cyan-900 hover:scale-90 transition-transform duration-300">
  About Our AI Short Video Generator
</h1>    
        <p className="text-lg leading-relaxed text-gray-700 mb-6">
              Our AI-powered short video generator is a groundbreaking tool designed to create captivating short story videos. By leveraging the power of programming languages and cutting-edge AI technology, this tool simplifies the process of storytelling and content creation.
            </p>
          </section>

          <section className="space-y-8">
            {/* Heading 1 */}
            <div> 
              <h2 className="text-2xl font-semibold mb-4 text-cyan-900 hover:scale-105 transition-transform duration-300 ">1: Creating Images</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Discover the magic of generating high-quality images using AI. This feature enables users to create stunning visuals with minimal effort, making it perfect for designers, marketers, and content creators. Whether you need illustrations, icons, or realistic photos, our AI generator has you covered with a seamless process that produces exceptional results every time.
              </p>
              <div className="bg-gray-100  shadow-md rounded-lg">

                <img
                  src="creatingimages.jpg"
                  alt="Creating Images"
                  className="w-full h-5/6 object-cover mb-4 hover:scale-105 transition-transform duration-300 rounded-lg"
                />
              </div>
            </div>

            {/* Heading 2 */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-cyan-900 hover:scale-105 transition-transform duration-300">2: Advanced Softwares</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Harness the power of advanced software tools integrated into our platform. These tools ensure precision, efficiency, and flexibility for users across various industries. The software is designed to adapt to your needs, whether you’re creating animations, editing videos, or designing graphics.
              </p>
              <div className="bg-gray-100 shadow-md rounded-lg">

                <img
                  src="advancesoftwares.jpg"
                  alt="Advanced Softwares"
                  className="w-full h-5/6 object-cover mb-4 hover:scale-105 transition-transform duration-300 rounded-lg"
                />
              </div>
            </div>

            {/* Heading 3 */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-cyan-900 hover:scale-105 transition-transform duration-300">3: Images By Coding</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Explore a wide range of image types that can be created using our platform. From vector art to high-resolution photography, our AI accommodates diverse needs. Whether it’s for professional projects or personal creativity, you’ll find the right type of image to meet your goals.
              </p>
              <div className="bg-gray-100 shadow-md rounded-lg">

                <img
                  src="banner1.jpg"
                  alt="Types of Images"
                  className="w-full h-5/6 object-cover mb-4 hover:scale-105 transition-transform duration-300 rounded-lg"
                />
              </div>
            </div>

            {/* Heading 4 */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-cyan-900 hover:scale-105 transition-transform duration-300">4: Subscriptions</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Unlock premium features and exclusive tools with our subscription plans. Designed for professionals and enthusiasts alike, our subscriptions offer great value and advanced capabilities to enhance your creative process. Join our growing community and take your projects to the next level.
              </p>
              <div className="bg-gray-100  shadow-md rounded-lg">
                <img
                  src="subscriptions.jpg"
                  alt="Creating Images"
                  className="w-full h-5/6 object-cover mb-4 hover:scale-105 transition-transform duration-300 rounded-lg" 
                />
              </div>
              <div className="text-center">
              <br />
              <br />
              <button
             className="w-1/2 px-6 py-3 text-lg font-bold text-cyan-900 bg-cyan-100 rounded-md shadow-lg hover:bg-cyan-900 hover:text-white hover:scale-110 transition-all duration-300 ease-in-out"
                      >
                 Buy Now
                   </button>

              </div>
            </div>

            {/* Heading 5 */}
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-cyan-900 hover:scale-105 transition-transform duration-300">5: Create with a Click</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Simplify your creative process with just a single click. Our platform is built for ease of use, ensuring that even beginners can produce professional-grade content. Say goodbye to complicated workflows and hello to efficiency and creativity like never before.
              </p>
              <div className="bg-gray-100 shadow-md rounded-lg">
                <img
                  src="createwithaimage.jpg"
                  alt="Create with a Click"
                  className="w-full h-5/6 object-cover mb-4 hover:scale-105 transition-transform duration-300 rounded-lg"
                />
              </div>
            </div>
          </section>
            <br />
          <div className="text-center mt-12">
          <button
  className="w-1/2 px-12 py-4 text-lg font-bold text-cyan-900 bg-cyan-100 rounded-md shadow-lg hover:bg-cyan-900 hover:text-white hover:scale-110 transition-all duration-300 ease-in-out"
>
  Let’s Create!
</button>

          </div>
        </main>
      </div>
    </div>
  );
}
