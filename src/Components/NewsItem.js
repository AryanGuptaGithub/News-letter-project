import React, { Component } from "react";


export class NewsItem extends Component {


  render() {

    const a=()=>{
      date=new Date();
      return date.toGMTString()
    }

    
    let {title,description,imageUrl,newUrl,author,date,source}=this.props;
    return (
      <div>
        <div className="card">
        <span className="position-absolute top-0  translate-middle badge rounded-pill bg-danger" style={{zIndex:'1',left:'90%'}} >
              {source}
               <span className="visually-hidden">unread messages</span>
           </span>
          <img src={!imageUrl?'https://i.insider.com/67a4adffbfebcc4d029dfbd9?width=1200&format=jpeg':imageUrl} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <p className="card-text">
              {description}
            </p>
            <p className="card-text"><small className="text-muted">By {!author?"Unknow":author} on {a()}</small></p>
            <a href={newUrl}  target="_blank" className="btn btn-dark btn-sm" rel="noopener noreferrer">
              Go somewhere
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;
