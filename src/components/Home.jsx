import React from 'react'
import ImageUpload from './ImageUpload'
import ImagePreview from './ImagePreview'
import { useState } from 'react'
import { enhancedImageAPI } from '../utils/enhancedImageApi'

const Home = () => {
    const [uploadImage, setUploadImage] = useState(null);
    const [enhancedImage, setEnhancedImage] = useState(null);   
    const [loading, setLoading] = useState(null);

    const UploadImageHandler= async (file)=>{
        setUploadImage(URL.createObjectURL(file));
        setLoading(true);  

            try{
              const enhancedURL = await enhancedImageAPI(file);
              setEnhancedImage(enhancedURL)
              setLoading(false)
            }
            catch(error){
              console.log(error);
            }

    };

  return (
       <div className= 'w-full h-full'>      
        <div className='absolute flex flex-col items-center justify-center h-full w-full'>
      <div className='text-center mb-8  text-white'>
        <h1 className='text-4xl font-bold'>AI Image Enhancer {" "}</h1>
        <p> Upload Your Image and let AI enhance it for you!</p>
      </div>  
<ImageUpload UploadImageHandler={UploadImageHandler} />
    <ImagePreview 
    loading={loading}
    uploaded={uploadImage}
    enhanced={enhancedImage?.image}
    />
    <div className='text-md  pt-5 text-gray-500'>
    powered by @iamkanishk
   </div>
    </div>
      <img src='https://images.pexels.com/photos/10001601/pexels-photo-10001601.jpeg' className='w-full h-screen '/>
   </div>
   


    
  )
}

export default Home




