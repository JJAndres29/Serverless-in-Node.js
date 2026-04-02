
import {createRequire as ___nfyCreateRequire} from "module";
import {fileURLToPath as ___nfyFileURLToPath} from "url";
import {dirname as ___nfyPathDirname} from "path";
let __filename=___nfyFileURLToPath(import.meta.url);
let __dirname=___nfyPathDirname(___nfyFileURLToPath(import.meta.url));
let require=___nfyCreateRequire(import.meta.url);


// netlify/functions/github-discord/github-discord.mts
var notify = async (message) => {
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) {
    console.error("DISCORD_WEBHOOK_URL no est\xE1 configurada");
    return false;
  }
  const body = { content: message };
  const resp = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  if (!resp.ok) {
    const text = await resp.text().catch(() => "");
    console.error("Error sending message to discord", resp.status, text);
    return false;
  }
  return true;
};
var onStar = (payload) => {
  let message = "";
  const { action, sender, repository } = payload;
  return `User ${sender.login}  ${action} star on ${repository.full_name}`;
};
var onIssue = (payload) => {
  const { action, issue } = payload;
  if (action === "opened") {
    return `An issue was opened with this title ${issue.title}`;
  }
  if (action === "closed") {
    return `An issue was closed by ${issue.user.login}`;
  }
  if (action === "reopened") {
    return `An issue was reopened by ${issue.user.login}`;
  }
  return `Unhanled action for the issue event ${action}`;
};
var github_discord_default = async (event, _context) => {
  const githubEvent = event.headers.get("x-github-event") ?? "unknown";
  let payload = {};
  try {
    payload = await event.json();
  } catch (err) {
    console.error("Error parsing request body as JSON:", err);
  }
  let message;
  console.log("payload", payload);
  switch (githubEvent) {
    case "star":
      message = onStar(payload);
      break;
    case "issues":
      message = onIssue(payload);
      break;
    default:
      message = `Unknown event ${githubEvent}`;
  }
  try {
    const success = await notify(message);
    if (!success) {
      return new Response(JSON.stringify({ error: "No se pudo enviar el mensaje a Discord" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response(JSON.stringify({ status: "Done" }), {
      status: 200,
      headers: {
        "Content-Type": "application/json"
      }
    });
  } catch (error) {
    console.error("Excepci\xF3n en github-discord function", error);
    return new Response(JSON.stringify({ error: "Error interno de servidor" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
export {
  github_discord_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsibmV0bGlmeS9mdW5jdGlvbnMvZ2l0aHViLWRpc2NvcmQvZ2l0aHViLWRpc2NvcmQubXRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgdHlwZSB7IENvbnRleHQgfSBmcm9tIFwiQG5ldGxpZnkvZnVuY3Rpb25zXCJcclxuIFxyXG5jb25zdCBub3RpZnkgPSBhc3luYyAobWVzc2FnZTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuPiA9PiB7XHJcbiAgY29uc3Qgd2ViaG9vayA9IHByb2Nlc3MuZW52LkRJU0NPUkRfV0VCSE9PS19VUkxcclxuICBpZiAoIXdlYmhvb2spIHtcclxuICAgIGNvbnNvbGUuZXJyb3IoJ0RJU0NPUkRfV0VCSE9PS19VUkwgbm8gZXN0XHUwMEUxIGNvbmZpZ3VyYWRhJylcclxuICAgIHJldHVybiBmYWxzZVxyXG4gIH1cclxuXHJcbiAgY29uc3QgYm9keSA9IHsgY29udGVudDogbWVzc2FnZSB9XHJcblxyXG4gIGNvbnN0IHJlc3AgPSBhd2FpdCBmZXRjaCh3ZWJob29rLCB7XHJcbiAgICBtZXRob2Q6ICdQT1NUJyxcclxuICAgIGhlYWRlcnM6IHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9LFxyXG4gICAgYm9keTogSlNPTi5zdHJpbmdpZnkoYm9keSksXHJcbiAgfSlcclxuXHJcbiAgaWYgKCFyZXNwLm9rKSB7XHJcbiAgICBjb25zdCB0ZXh0ID0gYXdhaXQgcmVzcC50ZXh0KCkuY2F0Y2goKCkgPT4gJycpXHJcbiAgICBjb25zb2xlLmVycm9yKCdFcnJvciBzZW5kaW5nIG1lc3NhZ2UgdG8gZGlzY29yZCcsIHJlc3Auc3RhdHVzLCB0ZXh0KVxyXG4gICAgcmV0dXJuIGZhbHNlXHJcbiAgfVxyXG5cclxuICByZXR1cm4gdHJ1ZVxyXG59XHJcblxyXG4gICAgY29uc3Qgb25TdGFyID0gKCBwYXlsb2FkOiBhbnkpOiBzdHJpbmcgPT4ge1xyXG5cclxuICAgICAgICBsZXQgbWVzc2FnZTogc3RyaW5nID0gJyc7XHJcbiAgICAgICAgY29uc3QgeyBhY3Rpb24sIHNlbmRlciwgcmVwb3NpdG9yeSB9ID0gcGF5bG9hZDtcclxuXHJcbiAgICAgICAgcmV0dXJuIGBVc2VyICR7IHNlbmRlci5sb2dpbn0gICR7IGFjdGlvbiB9IHN0YXIgb24gJHsgcmVwb3NpdG9yeS5mdWxsX25hbWV9YDtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBvbklzc3VlID0oIHBheWxvYWQ6IGFueSApOnN0cmluZyA9PiB7XHJcblxyXG4gICAgICAgIGNvbnN0IHsgYWN0aW9uLCBpc3N1ZSB9ID0gcGF5bG9hZDtcclxuXHJcbiAgICAgICAgaWYgKCBhY3Rpb24gPT09ICdvcGVuZWQnICkge1xyXG4gICAgICAgICAgICByZXR1cm4gYEFuIGlzc3VlIHdhcyBvcGVuZWQgd2l0aCB0aGlzIHRpdGxlICR7IGlzc3VlLnRpdGxlfWA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIGFjdGlvbiA9PT0gJ2Nsb3NlZCcgKSB7XHJcbiAgICAgICAgICAgIHJldHVybiBgQW4gaXNzdWUgd2FzIGNsb3NlZCBieSAkeyBpc3N1ZS51c2VyLmxvZ2lufWA7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIGFjdGlvbiA9PT0gJ3Jlb3BlbmVkJyApIHtcclxuICAgICAgICAgICAgcmV0dXJuIGBBbiBpc3N1ZSB3YXMgcmVvcGVuZWQgYnkgJHsgaXNzdWUudXNlci5sb2dpbn1gO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgXHJcbiAgICAgICAgcmV0dXJuIGBVbmhhbmxlZCBhY3Rpb24gZm9yIHRoZSBpc3N1ZSBldmVudCAkeyBhY3Rpb24gfWA7XHJcbiAgICAgICAgICAgIFxyXG5cclxuICAgIH1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IGFzeW5jIChldmVudDogUmVxdWVzdCwgX2NvbnRleHQ6IENvbnRleHQpID0+IHtcclxuXHJcbiAgY29uc3QgZ2l0aHViRXZlbnQgPSBldmVudC5oZWFkZXJzLmdldCgneC1naXRodWItZXZlbnQnKSA/PyAndW5rbm93bidcclxuXHJcbiAgbGV0IHBheWxvYWQ6IGFueSA9IHt9XHJcbiAgdHJ5IHtcclxuICAgIHBheWxvYWQgPSBhd2FpdCBldmVudC5qc29uKClcclxuICB9IGNhdGNoIChlcnIpIHtcclxuICAgIGNvbnNvbGUuZXJyb3IoJ0Vycm9yIHBhcnNpbmcgcmVxdWVzdCBib2R5IGFzIEpTT046JywgZXJyKVxyXG4gIH1cclxuXHJcbiAgbGV0IG1lc3NhZ2U6IHN0cmluZztcclxuICBjb25zb2xlLmxvZygncGF5bG9hZCcsIHBheWxvYWQpO1xyXG4gIFxyXG4gIHN3aXRjaCggZ2l0aHViRXZlbnQgKSB7XHJcblxyXG4gICAgICAgICAgICBjYXNlICdzdGFyJzpcclxuICAgICAgICAgICAgICAgIG1lc3NhZ2UgPSBvblN0YXIoIHBheWxvYWQgKTtcclxuICAgICAgICAgICAgYnJlYWs7XHJcblxyXG4gICAgICAgICAgICBjYXNlICdpc3N1ZXMnOlxyXG4gICAgICAgICAgICAgICAgbWVzc2FnZSA9IG9uSXNzdWUocGF5bG9hZCk7XHJcbiAgICAgICAgICAgIGJyZWFrO1xyXG5cclxuICAgICAgICAgICAgZGVmYXVsdDpcclxuICAgICAgICAgICAgICAgIG1lc3NhZ2UgPSBgVW5rbm93biBldmVudCAkeyBnaXRodWJFdmVudH1gO1xyXG4gICAgICAgICAgICAgICAgXHJcbiAgICAgICAgfVxyXG4gIFxyXG4gIFxyXG4gIHRyeSB7XHJcbiAgICBjb25zdCBzdWNjZXNzID0gYXdhaXQgbm90aWZ5KCBtZXNzYWdlIClcclxuXHJcbiAgICBpZiAoIXN1Y2Nlc3MpIHtcclxuICAgICAgcmV0dXJuIG5ldyBSZXNwb25zZShKU09OLnN0cmluZ2lmeSh7IGVycm9yOiAnTm8gc2UgcHVkbyBlbnZpYXIgZWwgbWVuc2FqZSBhIERpc2NvcmQnIH0pLCB7XHJcbiAgICAgICAgc3RhdHVzOiA1MDAsXHJcbiAgICAgICAgaGVhZGVyczogeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXHJcbiAgICAgIH0pXHJcbiAgICB9XHJcblxyXG4gICAgcmV0dXJuIG5ldyBSZXNwb25zZShKU09OLnN0cmluZ2lmeSh7IHN0YXR1czogJ0RvbmUnIH0pLCB7XHJcbiAgICAgIHN0YXR1czogMjAwLFxyXG4gICAgICBoZWFkZXJzOiB7XHJcbiAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyxcclxuICAgICAgfSxcclxuICAgIH0pXHJcbiAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgIGNvbnNvbGUuZXJyb3IoJ0V4Y2VwY2lcdTAwRjNuIGVuIGdpdGh1Yi1kaXNjb3JkIGZ1bmN0aW9uJywgZXJyb3IpXHJcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKEpTT04uc3RyaW5naWZ5KHsgZXJyb3I6ICdFcnJvciBpbnRlcm5vIGRlIHNlcnZpZG9yJyB9KSwge1xyXG4gICAgICBzdGF0dXM6IDUwMCxcclxuICAgICAgaGVhZGVyczogeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXHJcbiAgICB9KVxyXG4gIH1cclxufVxyXG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7O0FBRUEsSUFBTSxTQUFTLE9BQU8sWUFBc0M7QUFDMUQsUUFBTSxVQUFVLFFBQVEsSUFBSTtBQUM1QixNQUFJLENBQUMsU0FBUztBQUNaLFlBQVEsTUFBTSw0Q0FBeUM7QUFDdkQsV0FBTztBQUFBLEVBQ1Q7QUFFQSxRQUFNLE9BQU8sRUFBRSxTQUFTLFFBQVE7QUFFaEMsUUFBTSxPQUFPLE1BQU0sTUFBTSxTQUFTO0FBQUEsSUFDaEMsUUFBUTtBQUFBLElBQ1IsU0FBUyxFQUFFLGdCQUFnQixtQkFBbUI7QUFBQSxJQUM5QyxNQUFNLEtBQUssVUFBVSxJQUFJO0FBQUEsRUFDM0IsQ0FBQztBQUVELE1BQUksQ0FBQyxLQUFLLElBQUk7QUFDWixVQUFNLE9BQU8sTUFBTSxLQUFLLEtBQUssRUFBRSxNQUFNLE1BQU0sRUFBRTtBQUM3QyxZQUFRLE1BQU0sb0NBQW9DLEtBQUssUUFBUSxJQUFJO0FBQ25FLFdBQU87QUFBQSxFQUNUO0FBRUEsU0FBTztBQUNUO0FBRUksSUFBTSxTQUFTLENBQUUsWUFBeUI7QUFFdEMsTUFBSSxVQUFrQjtBQUN0QixRQUFNLEVBQUUsUUFBUSxRQUFRLFdBQVcsSUFBSTtBQUV2QyxTQUFPLFFBQVMsT0FBTyxLQUFLLEtBQU0sTUFBTyxZQUFhLFdBQVcsU0FBUztBQUM5RTtBQUVBLElBQU0sVUFBUyxDQUFFLFlBQXlCO0FBRXRDLFFBQU0sRUFBRSxRQUFRLE1BQU0sSUFBSTtBQUUxQixNQUFLLFdBQVcsVUFBVztBQUN2QixXQUFPLHVDQUF3QyxNQUFNLEtBQUs7QUFBQSxFQUM5RDtBQUVBLE1BQUssV0FBVyxVQUFXO0FBQ3ZCLFdBQU8sMEJBQTJCLE1BQU0sS0FBSyxLQUFLO0FBQUEsRUFDdEQ7QUFFQSxNQUFLLFdBQVcsWUFBYTtBQUN6QixXQUFPLDRCQUE2QixNQUFNLEtBQUssS0FBSztBQUFBLEVBQ3hEO0FBR0EsU0FBTyx1Q0FBd0MsTUFBTztBQUcxRDtBQUVKLElBQU8seUJBQVEsT0FBTyxPQUFnQixhQUFzQjtBQUUxRCxRQUFNLGNBQWMsTUFBTSxRQUFRLElBQUksZ0JBQWdCLEtBQUs7QUFFM0QsTUFBSSxVQUFlLENBQUM7QUFDcEIsTUFBSTtBQUNGLGNBQVUsTUFBTSxNQUFNLEtBQUs7QUFBQSxFQUM3QixTQUFTLEtBQUs7QUFDWixZQUFRLE1BQU0sdUNBQXVDLEdBQUc7QUFBQSxFQUMxRDtBQUVBLE1BQUk7QUFDSixVQUFRLElBQUksV0FBVyxPQUFPO0FBRTlCLFVBQVEsYUFBYztBQUFBLElBRVosS0FBSztBQUNELGdCQUFVLE9BQVEsT0FBUTtBQUM5QjtBQUFBLElBRUEsS0FBSztBQUNELGdCQUFVLFFBQVEsT0FBTztBQUM3QjtBQUFBLElBRUE7QUFDSSxnQkFBVSxpQkFBa0IsV0FBVztBQUFBLEVBRS9DO0FBR04sTUFBSTtBQUNGLFVBQU0sVUFBVSxNQUFNLE9BQVEsT0FBUTtBQUV0QyxRQUFJLENBQUMsU0FBUztBQUNaLGFBQU8sSUFBSSxTQUFTLEtBQUssVUFBVSxFQUFFLE9BQU8seUNBQXlDLENBQUMsR0FBRztBQUFBLFFBQ3ZGLFFBQVE7QUFBQSxRQUNSLFNBQVMsRUFBRSxnQkFBZ0IsbUJBQW1CO0FBQUEsTUFDaEQsQ0FBQztBQUFBLElBQ0g7QUFFQSxXQUFPLElBQUksU0FBUyxLQUFLLFVBQVUsRUFBRSxRQUFRLE9BQU8sQ0FBQyxHQUFHO0FBQUEsTUFDdEQsUUFBUTtBQUFBLE1BQ1IsU0FBUztBQUFBLFFBQ1AsZ0JBQWdCO0FBQUEsTUFDbEI7QUFBQSxJQUNGLENBQUM7QUFBQSxFQUNILFNBQVMsT0FBTztBQUNkLFlBQVEsTUFBTSwyQ0FBd0MsS0FBSztBQUMzRCxXQUFPLElBQUksU0FBUyxLQUFLLFVBQVUsRUFBRSxPQUFPLDRCQUE0QixDQUFDLEdBQUc7QUFBQSxNQUMxRSxRQUFRO0FBQUEsTUFDUixTQUFTLEVBQUUsZ0JBQWdCLG1CQUFtQjtBQUFBLElBQ2hELENBQUM7QUFBQSxFQUNIO0FBQ0Y7IiwKICAibmFtZXMiOiBbXQp9Cg==
