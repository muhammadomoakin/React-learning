import RobotImage from "../assets/robot.png";
import UserImage from "../assets/user.png";

export function ChatMessage({ message, sender }) {
  return (
    <div className={sender === "user" ? "user-message" : "chatbot-message"}>
      {sender === "chatbot" && (
        <img src={RobotImage} alt="image" className="chat-message-icon" />
      )}
      <div className="chat-message-text">{message}</div>
      {sender === "user" && (
        <img src={UserImage} alt="image" className="chat-message-icon" />
      )}
    </div>
  );

  // const message = props.message;
  // const sender = props.sender;
  // const {message, sender} = props;

  // if(sender === 'chatbot'){
  //   return(
  //     <div>
  //       <img src="robot.png" alt="" width="50px"/>
  //       {message}
  //     </div>
  //   )
  // }
}
