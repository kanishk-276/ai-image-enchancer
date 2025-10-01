import React from 'react'

const ImageUpload = (props) => {
    const ShowImageHandler = (e) => {
        const file = e.target.files[0];
        if (file) {
            props.UploadImageHandler(file);
        }
    };

  return (
  <div className=" bg-gray-200 opacity-50 backdrop:blur-[50px] rounded-2xl p-6 w-full max-w-2xl">
            <label
                htmlFor="fileInput"
                className="block w-full cursor-pointer border-2 border-dashed border-gray-500 rounded-lg p-6 text-center hover:border-black transition-all"
            >
                <input
                    type="file"
                    id="fileInput"
                    className="hidden"
                    onChange={ShowImageHandler}
                />
<svg className='w-10 h-10 ml-65 mb-5'  xmlns="http://www.w3.org/2000/svg" width="512" height="512"  
fill="#000000" viewBox="0 0 24 24" >
<path d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4z"></path><path d="M12 2C6.49 2 2 6.49 2 12s4.49 10 10 10 10-4.49 10-10S17.51 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8"></path>
</svg>
                <span className="text-lg font-medium text-gray-900">
                    Click and drag to upload your image
                </span>
            </label>
        </div>
  )
}

export default ImageUpload
