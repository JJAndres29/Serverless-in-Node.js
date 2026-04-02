
import {createRequire as ___nfyCreateRequire} from "module";
import {fileURLToPath as ___nfyFileURLToPath} from "url";
import {dirname as ___nfyPathDirname} from "path";
let __filename=___nfyFileURLToPath(import.meta.url);
let __dirname=___nfyPathDirname(___nfyFileURLToPath(import.meta.url));
let require=___nfyCreateRequire(import.meta.url);


// netlify/functions/hello/hello.mts
var hello_default = async (req, context) => {
  console.log("Hola mundo desde Hello handler");
  return new Response(JSON.stringify("Hello, world!"), {
    status: 200,
    headers: {
      "Content-Type": "application/json"
    }
  });
};
export {
  hello_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsibmV0bGlmeS9mdW5jdGlvbnMvaGVsbG8vaGVsbG8ubXRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgdHlwZSB7IENvbnRleHQgfSBmcm9tIFwiQG5ldGxpZnkvZnVuY3Rpb25zXCJcclxuIFxyXG5leHBvcnQgZGVmYXVsdCBhc3luYyAocmVxOiBSZXF1ZXN0LCBjb250ZXh0OiBDb250ZXh0KSA9PiB7XHJcbiAgXHJcbiAgY29uc29sZS5sb2coJ0hvbGEgbXVuZG8gZGVzZGUgSGVsbG8gaGFuZGxlcicpO1xyXG4gIFxyXG5cclxuICByZXR1cm4gbmV3IFJlc3BvbnNlKEpTT04uc3RyaW5naWZ5KFwiSGVsbG8sIHdvcmxkIVwiKSx7XHJcbiAgICBzdGF0dXM6MjAwLFxyXG4gICAgaGVhZGVyczoge1xyXG4gICAgICAnQ29udGVudC1UeXBlJzonYXBwbGljYXRpb24vanNvbidcclxuICAgIH1cclxuICB9KVxyXG59Il0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7OztBQUVBLElBQU8sZ0JBQVEsT0FBTyxLQUFjLFlBQXFCO0FBRXZELFVBQVEsSUFBSSxnQ0FBZ0M7QUFHNUMsU0FBTyxJQUFJLFNBQVMsS0FBSyxVQUFVLGVBQWUsR0FBRTtBQUFBLElBQ2xELFFBQU87QUFBQSxJQUNQLFNBQVM7QUFBQSxNQUNQLGdCQUFlO0FBQUEsSUFDakI7QUFBQSxFQUNGLENBQUM7QUFDSDsiLAogICJuYW1lcyI6IFtdCn0K
