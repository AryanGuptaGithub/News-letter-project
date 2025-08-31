import React, { Component } from 'react';
import NewsItem from './NewsItem';
import PropTypes from 'prop-types';
import Spin from './Spin';
import InfiniteScroll from 'react-infinite-scroll-component';

export class News extends Component {
  static defaultProps = {
    country: 'us',
    pageSize: 10,
    category: 'general',
  };

  static propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

  capitalizeFirstLetter = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0,
    };
  }

  async updateNews() {
    this.setState({ loading: true });

    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apikey=8af8ec8182254cd99ad4c2a6c804090a&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    
    try {
      let data = await fetch(url);
      let parsedData = await data.json();
      this.setState({
        articles: parsedData.articles || [ ],
        totalResults: parsedData.totalResults || 0,
        loading: false,
      });
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  }

  async componentDidMount() {
    document.title = `${this.capitalizeFirstLetter(this.props.category)} - GlobalTrack`;
    this.updateNews();
  }

  fetchMoreData = async () => {
    
    const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apikey=8af8ec8182254cd99ad4c2a6c804090a&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
    this.setState({ page: this.state.page + 1 });
    
    try {
      let data = await fetch(url);
      let parsedData = await data.json();
      this.setState({
        articles: this.state.articles.concat(parsedData.articles)|| [],
        totalResults: parsedData.totalResults,
      });
    } catch (error) {
      console.error("Error fetching more news:", error);
    }
  };

  render() {
    return (
      <>
        <h2 className="text-center" style={{ margin: '35px 0px' ,marginTop:'90px' }}>
          Top Headlines - {this.props.category}
        </h2>
        {this.state.loading && <Spin/> } 
        <InfiniteScroll
          dataLength={this.state.articles.length || 0}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<Spin />}
        >
          <div className="container">

          <div className="row">
            {this.state.articles.map((element) => (
              <div className="col-md-4 my-3" key={element.url}>
                <NewsItem
                  title={element.title}
                  description={element.description}
                  imageUrl={element.urlToImage}
                  newUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}
                  />
              </div>
            ))}
          </div>
            </div>
        </InfiniteScroll>
      </>
    );
  }
}

export default News;
