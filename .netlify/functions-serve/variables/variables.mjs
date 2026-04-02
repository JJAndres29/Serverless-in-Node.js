
import {createRequire as ___nfyCreateRequire} from "module";
import {fileURLToPath as ___nfyFileURLToPath} from "url";
import {dirname as ___nfyPathDirname} from "path";
let __filename=___nfyFileURLToPath(import.meta.url);
let __dirname=___nfyPathDirname(___nfyFileURLToPath(import.meta.url));
let require=___nfyCreateRequire(import.meta.url);


// netlify/functions/variables/variables.mts
var variables_default = async (req, context) => {
  const myImportantVariable = process.env.MY_IMPORTANT_VARIABLE;
  if (!myImportantVariable) {
    throw "Missing MY_IMPORTANT_VARIABLE";
  }
  console.log("Hola mundo desde los logs");
  return new Response(JSON.stringify({ myImportantVariable: myImportantVariable ?? null }), {
    status: 200,
    headers: {
      "Content-Type": "application/json"
    }
  });
};
export {
  variables_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsibmV0bGlmeS9mdW5jdGlvbnMvdmFyaWFibGVzL3ZhcmlhYmxlcy5tdHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCB0eXBlIHsgQ29udGV4dCB9IGZyb20gXCJAbmV0bGlmeS9mdW5jdGlvbnNcIlxyXG4gXHJcbmV4cG9ydCBkZWZhdWx0IGFzeW5jIChyZXE6IFJlcXVlc3QsIGNvbnRleHQ6IENvbnRleHQpID0+IHtcclxuXHJcbiAgY29uc3QgbXlJbXBvcnRhbnRWYXJpYWJsZSA9IHByb2Nlc3MuZW52Lk1ZX0lNUE9SVEFOVF9WQVJJQUJMRTtcclxuXHJcbiAgaWYgKCAhbXlJbXBvcnRhbnRWYXJpYWJsZSApIHtcclxuICAgIHRocm93ICdNaXNzaW5nIE1ZX0lNUE9SVEFOVF9WQVJJQUJMRSc7XHJcbiAgfVxyXG4gIFxyXG4gIGNvbnNvbGUubG9nKCdIb2xhIG11bmRvIGRlc2RlIGxvcyBsb2dzJyk7XHJcbiAgXHJcblxyXG4gIHJldHVybiBuZXcgUmVzcG9uc2UoSlNPTi5zdHJpbmdpZnkoe215SW1wb3J0YW50VmFyaWFibGU6IG15SW1wb3J0YW50VmFyaWFibGUgPz8gbnVsbCB9KSx7XHJcbiAgICBzdGF0dXM6MjAwLFxyXG4gICAgaGVhZGVyczoge1xyXG4gICAgICAnQ29udGVudC1UeXBlJzonYXBwbGljYXRpb24vanNvbidcclxuICAgIH1cclxuICB9KVxyXG59Il0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7OztBQUVBLElBQU8sb0JBQVEsT0FBTyxLQUFjLFlBQXFCO0FBRXZELFFBQU0sc0JBQXNCLFFBQVEsSUFBSTtBQUV4QyxNQUFLLENBQUMscUJBQXNCO0FBQzFCLFVBQU07QUFBQSxFQUNSO0FBRUEsVUFBUSxJQUFJLDJCQUEyQjtBQUd2QyxTQUFPLElBQUksU0FBUyxLQUFLLFVBQVUsRUFBQyxxQkFBcUIsdUJBQXVCLEtBQUssQ0FBQyxHQUFFO0FBQUEsSUFDdEYsUUFBTztBQUFBLElBQ1AsU0FBUztBQUFBLE1BQ1AsZ0JBQWU7QUFBQSxJQUNqQjtBQUFBLEVBQ0YsQ0FBQztBQUNIOyIsCiAgIm5hbWVzIjogW10KfQo=
