import { SearchOutlined } from "@ant-design/icons"
import { memo, useEffect, useState } from "react"
import classes from './Search.module.css'
import { Input } from "antd"

interface SearchProps {
  onSearchChange: (searchValue: string) => void
}

const Search: React.FC<SearchProps> = ({ onSearchChange }) => {

  const [searchValue, setSearchValue] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(searchValue)
    }, 500)
    return () => {
      clearTimeout(timer)
    }
  }, [searchValue])
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value.trim()
    setSearchValue(searchValue)
  }

  return (
    <div className={classes.Search}>
      <SearchOutlined />
      <Input value={searchValue} onChange={handleSearchChange} style={{ width: '80%', borderRadius: '30rem', backgroundColor: '#f5f5f5' }} placeholder="请输入搜索内容" prefix={<SearchOutlined />} />
    </div>
  )
}

export default memo(Search)