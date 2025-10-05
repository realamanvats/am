// interface FSItem {
//     id: string;
//     uid: string;
//     name: string;
//     path: string;
//     is_dir: boolean;
//     parent_id: string;
//     parent_uid: string;
//     created: number;
//     modified: number;
//     accessed: number;
//     size: number | null;
//     writable: boolean;
// }

// interface PuterUser {
//     uuid: string;
//     username: string;
// }

// interface KVItem {
//     key: string;
//     value: string;
// }

// interface ChatMessageContent {
//     type: "file" | "text";
//     puter_path?: string;
//     text?: string;
// }

// interface ChatMessage {
//     role: "user" | "assistant" | "system";
//     content: string | ChatMessageContent[];
// }

// interface PuterChatOptions {
//     model?: string;
//     stream?: boolean;
//     max_tokens?: number;
//     temperature?: number;
//     tools?: {
//         type: "function";
//         function: {
//             name: string;
//             description: string;
//             parameters: { type: string; properties: {} };
//         }[];
//     };
// }

// interface AIResponse {
//     index: number;
//     message: {
//         role: string;
//         content: string | any[];
//         refusal: null | string;
//         annotations: any[];
//     };
//     logprobs: null | any;
//     finish_reason: string;
//     usage: {
//         type: string;
//         model: string;
//         amount: number;
//         cost: number;
//     }[];
//     via_ai_chat_service: boolean;
// }
// // In puter.ts - update the deleteKV method
// const deleteKV = async (key: string) => {
//     const puter = getPuter();
//     if (!puter) {
//         setError("Puter.js not available");
//         return false;
//     }
//     try {
//         return await puter.kv.delete(key);
//     } catch (error) {
//         console.error("Error deleting KV:", error);
//         return false;
//     }
// };
// // Updated handleDeleteResume in home.tsx with better error handling
// const handleDeleteResume = async (resumeId: string) => {
//     if (confirm("Are you sure you want to delete this resume?")) {
//       try {
//         // Get the resume data first to access file paths
//         const resumeData = await kv.get(`resume:${resumeId}`);
//         if (!resumeData) {
//           throw new Error("Resume data not found in storage");
//         }

//         const resume = JSON.parse(resumeData) as Resume;
        
//         console.log("Deleting resume:", resumeId);
//         console.log("File paths:", { resumePath: resume.resumePath, imagePath: resume.imagePath });
        
//         // Delete associated files
//         const deletePromises = [];
        
//         if (resume.resumePath) {
//           deletePromises.push(
//             fs.delete(resume.resumePath).catch(err => 
//               console.warn("Failed to delete resume file:", err)
//             )
//           );
//         }
        
//         if (resume.imagePath) {
//           deletePromises.push(
//             fs.delete(resume.imagePath).catch(err => 
//               console.warn("Failed to delete image file:", err)
//             )
//           );
//         }
        
//         // Wait for all file deletions to complete
//         await Promise.all(deletePromises);
        
//         // Delete the KV entry
//         const kvResult = await kv.delete(`resume:${resumeId}`);
        
//         if (kvResult === false) {
//           throw new Error("Failed to delete resume from database");
//         }
        
//         // Remove from local state
//         setResumes(prev => prev.filter(resume => resume.id !== resumeId));
        
//         console.log("Resume deleted successfully");
        
//       } catch (error) {
//         console.error("Failed to delete resume:", error);
//         const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
//         alert(`Failed to delete resume: ${errorMessage}`);
//       }
//     }
//   }


// puter.d.ts - This should contain ONLY type definitions
interface FSItem {
    id: string;
    uid: string;
    name: string;
    path: string;
    is_dir: boolean;
    parent_id: string;
    parent_uid: string;
    created: number;
    modified: number;
    accessed: number;
    size: number | null;
    writable: boolean;
}

interface PuterUser {
    uuid: string;
    username: string;
}

interface KVItem {
    key: string;
    value: string;
}

interface ChatMessageContent {
    type: "file" | "text";
    puter_path?: string;
    text?: string;
}

interface ChatMessage {
    role: "user" | "assistant" | "system";
    content: string | ChatMessageContent[];
}

interface PuterChatOptions {
    model?: string;
    stream?: boolean;
    max_tokens?: number;
    temperature?: number;
    tools?: {
        type: "function";
        function: {
            name: string;
            description: string;
            parameters: { type: string; properties: {} };
        }[];
    };
}

interface AIResponse {
    index: number;
    message: {
        role: string;
        content: string | any[];
        refusal: null | string;
        annotations: any[];
    };
    logprobs: null | any;
    finish_reason: string;
    usage: {
        type: string;
        model: string;
        amount: number;
        cost: number;
    }[];
    via_ai_chat_service: boolean;
}