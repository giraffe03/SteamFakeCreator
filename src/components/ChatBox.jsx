import MessageBox from "./chatboxcomponents/MessageBox"
import EmoAttachBox from "./chatboxcomponents/EmoAttachBox"
import VoiceBox from "./chatboxcomponents/VoiceBox"


function ChatBox(){
    return (
        <div className="chat-container">
            <MessageBox />
            <EmoAttachBox />
            <VoiceBox />
            {/*insert weird dotted triangle here */}
        </div>
    )
}

export default ChatBox